import { Router } from 'express'
import type { RowDataPacket } from 'mysql2/promise'
import { z } from 'zod'
import { execute, logActivity, nowIso, query, queryOne } from '../db/index.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../utils/http.js'

export const bookingsRouter = Router()

function bookingCode(serviceId: string) {
  return `WP-${serviceId.slice(0, 3).toUpperCase()}-${Date.now().toString().slice(-6)}`
}

bookingsRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    const flags = await queryOne<RowDataPacket & { enabled: number }>(
      'SELECT enabled FROM system_flags WHERE `key` = ?',
      ['public_booking'],
    )
    if (flags && !flags.enabled) {
      return res.status(403).json({ error: 'Public booking is temporarily disabled' })
    }

    const body = z
      .object({
        serviceId: z.string().min(1),
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().min(3),
        date: z.string().min(1),
        guests: z.coerce.number().int().min(1).max(20),
        notes: z.string().optional().default(''),
      })
      .parse(req.body)

    const service = await queryOne<
      RowDataPacket & {
        id: string
        title: string
        price_from: number
        currency: string
        published: number
      }
    >('SELECT id, title, price_from, currency, published FROM services WHERE id = ?', [
      body.serviceId,
    ])

    if (!service || !service.published) {
      return res.status(404).json({ error: 'Service not found' })
    }

    const code = bookingCode(service.id)
    const stamp = nowIso()
    const result = await execute(
      `INSERT INTO bookings (
        code, service_id, service_title, name, email, phone, preferred_date, guests, notes,
        price_from, currency, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)`,
      [
        code,
        service.id,
        service.title,
        body.name,
        body.email,
        body.phone,
        body.date,
        body.guests,
        body.notes ?? '',
        service.price_from,
        service.currency,
        stamp,
        stamp,
      ],
    )

    await logActivity('booking', `New booking ${code} for ${service.title}`, {
      bookingId: Number(result.insertId),
      serviceId: service.id,
    })

    res.status(201).json({
      id: Number(result.insertId),
      code,
      serviceId: service.id,
      serviceTitle: service.title,
      date: body.date,
      guests: body.guests,
      createdAt: stamp,
    })
  }),
)

bookingsRouter.get(
  '/',
  requireAuth,
  asyncHandler(async (req, res) => {
    const status = typeof req.query.status === 'string' ? req.query.status : ''
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : ''
    let sql = 'SELECT * FROM bookings'
    const params: unknown[] = []
    const where: string[] = []
    if (status) {
      where.push('status = ?')
      params.push(status)
    }
    if (q) {
      where.push('(code LIKE ? OR name LIKE ? OR email LIKE ? OR service_title LIKE ?)')
      const like = `%${q}%`
      params.push(like, like, like, like)
    }
    if (where.length) sql += ` WHERE ${where.join(' AND ')}`
    sql += ' ORDER BY created_at DESC LIMIT 200'
    const rows = await query(sql, params)
    res.json(rows.map(mapBooking))
  }),
)

bookingsRouter.get(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const row = await queryOne('SELECT * FROM bookings WHERE id = ?', [Number(req.params.id)])
    if (!row) return res.status(404).json({ error: 'Booking not found' })
    res.json(mapBooking(row))
  }),
)

bookingsRouter.patch(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = z
      .object({
        status: z.enum(['new', 'contacted', 'confirmed', 'declined', 'completed']).optional(),
        staffNotes: z.string().optional(),
      })
      .parse(req.body)

    const existing = await queryOne('SELECT id FROM bookings WHERE id = ?', [Number(req.params.id)])
    if (!existing) return res.status(404).json({ error: 'Booking not found' })

    const stamp = nowIso()
    if (body.status !== undefined) {
      await execute('UPDATE bookings SET status = ?, updated_at = ? WHERE id = ?', [
        body.status,
        stamp,
        Number(req.params.id),
      ])
    }
    if (body.staffNotes !== undefined) {
      await execute('UPDATE bookings SET staff_notes = ?, updated_at = ? WHERE id = ?', [
        body.staffNotes,
        stamp,
        Number(req.params.id),
      ])
    }

    const row = await queryOne('SELECT * FROM bookings WHERE id = ?', [Number(req.params.id)])
    await logActivity('booking', `Updated booking #${req.params.id}`, body)
    res.json(mapBooking(row!))
  }),
)

function mapBooking(row: Record<string, unknown>) {
  return {
    id: row.id,
    code: row.code,
    serviceId: row.service_id,
    serviceTitle: row.service_title,
    name: row.name,
    email: row.email,
    phone: row.phone,
    date: row.preferred_date,
    guests: row.guests,
    notes: row.notes,
    priceFrom: row.price_from,
    currency: row.currency,
    status: row.status,
    staffNotes: row.staff_notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}
