import { Router } from 'express'
import type { RowDataPacket } from 'mysql2/promise'
import { query, queryOne } from '../db/index.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../utils/http.js'

export const dashboardRouter = Router()

dashboardRouter.get(
  '/',
  requireAuth,
  asyncHandler(async (_req, res) => {
    const count = async (sql: string) => {
      const row = await queryOne<RowDataPacket & { c: number }>(sql)
      return Number(row?.c || 0)
    }

    const bookingsByStatus = await query<{ status: string; c: number } & RowDataPacket>(
      'SELECT status, COUNT(*) AS c FROM bookings GROUP BY status',
    )
    const enquiriesByStatus = await query<{ status: string; c: number } & RowDataPacket>(
      'SELECT status, COUNT(*) AS c FROM enquiries GROUP BY status',
    )

    const recentBookings = await query(
      `SELECT id, code, service_title, name, preferred_date, guests, status, created_at
       FROM bookings ORDER BY created_at DESC LIMIT 8`,
    )
    const recentEnquiries = await query(
      `SELECT id, name, interest, status, created_at
       FROM enquiries ORDER BY created_at DESC LIMIT 8`,
    )
    const activity = await query(
      `SELECT id, kind, message, meta_json, created_at
       FROM activity_log ORDER BY created_at DESC LIMIT 20`,
    )
    const flags = await query('SELECT `key`, enabled FROM system_flags')
    const habitat = await query('SELECT id, label, value, unit FROM habitat_metrics')

    res.json({
      stats: {
        bookingsTotal: await count('SELECT COUNT(*) AS c FROM bookings'),
        bookingsNew: await count(`SELECT COUNT(*) AS c FROM bookings WHERE status = 'new'`),
        enquiriesTotal: await count('SELECT COUNT(*) AS c FROM enquiries'),
        enquiriesNew: await count(`SELECT COUNT(*) AS c FROM enquiries WHERE status = 'new'`),
        servicesPublished: await count('SELECT COUNT(*) AS c FROM services WHERE published = 1'),
        articlesPublished: await count('SELECT COUNT(*) AS c FROM articles WHERE published = 1'),
        pathModules: await count('SELECT COUNT(*) AS c FROM path_modules WHERE published = 1'),
        dawnRegions: await count('SELECT COUNT(*) AS c FROM dawn_regions'),
      },
      bookingsByStatus,
      enquiriesByStatus,
      recentBookings,
      recentEnquiries,
      activity,
      flags,
      habitat,
    })
  }),
)
