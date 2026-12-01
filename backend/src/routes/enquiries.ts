import { Router } from 'express'
import type { RowDataPacket } from 'mysql2/promise'
import { z } from 'zod'
import { execute, logActivity, nowIso, query, queryOne } from '../db/index.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../utils/http.js'

export const enquiriesRouter = Router()

enquiriesRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    const flags = await queryOne<RowDataPacket & { enabled: number }>(
      'SELECT enabled FROM system_flags WHERE `key` = ?',
      ['public_contact'],
    )
    if (flags && !flags.enabled) {
      return res.status(403).json({ error: 'Contact desk is temporarily disabled' })
    }

    const body = z
      .object({
        name: z.string().min(1),
        email: z.string().email(),
        interest: z.string().min(1),
        message: z.string().min(1),
        wovenPath: z.string().optional().default(''),
      })
      .parse(req.body)

    const stamp = nowIso()
    const result = await execute(
      `INSERT INTO enquiries (
        name, email, interest, message, woven_path, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, 'new', ?, ?)`,
      [body.name, body.email, body.interest, body.message, body.wovenPath ?? '', stamp, stamp],
    )

    await logActivity('enquiry', `New enquiry from ${body.name}`, {
      enquiryId: Number(result.insertId),
      interest: body.interest,
    })

    res.status(201).json({
      id: Number(result.insertId),
      status: 'new',
      createdAt: stamp,
    })
  }),
)

enquiriesRouter.get(
  '/',
  requireAuth,
  asyncHandler(async (req, res) => {
    const status = typeof req.query.status === 'string' ? req.query.status : ''
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : ''
    let sql = 'SELECT * FROM enquiries'
    const params: unknown[] = []
    const where: string[] = []
    if (status) {
      where.push('status = ?')
      params.push(status)
    }
    if (q) {
      where.push('(name LIKE ? OR email LIKE ? OR interest LIKE ? OR message LIKE ?)')
      const like = `%${q}%`
      params.push(like, like, like, like)
    }
    if (where.length) sql += ` WHERE ${where.join(' AND ')}`
    sql += ' ORDER BY created_at DESC LIMIT 200'
    const rows = await query(sql, params)
    res.json(rows.map(mapEnquiry))
  }),
)

enquiriesRouter.patch(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = z
      .object({
        status: z.enum(['new', 'contacted', 'planned', 'closed']).optional(),
        staffNotes: z.string().optional(),
      })
      .parse(req.body)

    const existing = await queryOne('SELECT id FROM enquiries WHERE id = ?', [Number(req.params.id)])
    if (!existing) return res.status(404).json({ error: 'Enquiry not found' })

    const stamp = nowIso()
    if (body.status !== undefined) {
      await execute('UPDATE enquiries SET status = ?, updated_at = ? WHERE id = ?', [
        body.status,
        stamp,
        Number(req.params.id),
      ])
    }
    if (body.staffNotes !== undefined) {
      await execute('UPDATE enquiries SET staff_notes = ?, updated_at = ? WHERE id = ?', [
        body.staffNotes,
        stamp,
        Number(req.params.id),
      ])
    }

    const row = await queryOne('SELECT * FROM enquiries WHERE id = ?', [Number(req.params.id)])
    await logActivity('enquiry', `Updated enquiry #${req.params.id}`, body)
    res.json(mapEnquiry(row!))
  }),
)

function mapEnquiry(row: Record<string, unknown>) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    interest: row.interest,
    message: row.message,
    wovenPath: row.woven_path,
    status: row.status,
    staffNotes: row.staff_notes,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }
}
