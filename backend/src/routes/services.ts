import { Router } from 'express'
import { z } from 'zod'
import { execute, logActivity, nowIso, query, queryOne } from '../db/index.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler, mapService } from '../utils/http.js'

export const servicesRouter = Router()

servicesRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category : ''
    let sql = 'SELECT * FROM services'
    const params: unknown[] = []
    const where: string[] = ['published = 1']
    if (category && category !== 'All') {
      where.push('category = ?')
      params.push(category)
    }
    sql += ` WHERE ${where.join(' AND ')} ORDER BY title ASC`
    const rows = await query(sql, params)
    res.json(rows.map(mapService))
  }),
)

servicesRouter.get(
  '/admin/all',
  requireAuth,
  asyncHandler(async (_req, res) => {
    const rows = await query('SELECT * FROM services ORDER BY title ASC')
    res.json(rows.map(mapService))
  }),
)

servicesRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const row = await queryOne('SELECT * FROM services WHERE id = ?', [req.params.id])
    if (!row || (!row.published && !req.headers.authorization)) {
      return res.status(404).json({ error: 'Service not found' })
    }
    res.json(mapService(row))
  }),
)

const serviceBody = z.object({
  id: z.string().min(1).optional(),
  title: z.string().min(1),
  category: z.string().min(1),
  summary: z.string().min(1),
  detail: z.string().min(1),
  duration: z.string().min(1),
  group: z.string().min(1),
  priceFrom: z.coerce.number().min(0),
  currency: z.string().default('USD'),
  includes: z.array(z.string()).default([]),
  image: z.string().min(1),
  related: z.array(z.string()).default([]),
  published: z.boolean().default(true),
})

servicesRouter.put(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = serviceBody.parse(req.body)
    const stamp = nowIso()
    const existing = await queryOne('SELECT id FROM services WHERE id = ?', [req.params.id])
    if (!existing) return res.status(404).json({ error: 'Service not found' })

    await execute(
      `UPDATE services SET
        title = ?, category = ?, summary = ?, detail = ?, duration = ?, group_size = ?,
        price_from = ?, currency = ?, includes_json = CAST(? AS JSON), image = ?,
        related_json = CAST(? AS JSON), published = ?, updated_at = ?
       WHERE id = ?`,
      [
        body.title,
        body.category,
        body.summary,
        body.detail,
        body.duration,
        body.group,
        body.priceFrom,
        body.currency,
        JSON.stringify(body.includes),
        body.image,
        JSON.stringify(body.related),
        body.published ? 1 : 0,
        stamp,
        req.params.id,
      ],
    )

    await logActivity('service', `Updated service ${req.params.id}`)
    const row = await queryOne('SELECT * FROM services WHERE id = ?', [req.params.id])
    res.json(mapService(row!))
  }),
)

servicesRouter.post(
  '/',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = serviceBody.extend({ id: z.string().min(1) }).parse(req.body)
    const stamp = nowIso()
    await execute(
      `INSERT INTO services (
        id, title, category, summary, detail, duration, group_size, price_from, currency,
        includes_json, image, related_json, published, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, CAST(? AS JSON), ?, CAST(? AS JSON), ?, ?)`,
      [
        body.id,
        body.title,
        body.category,
        body.summary,
        body.detail,
        body.duration,
        body.group,
        body.priceFrom,
        body.currency,
        JSON.stringify(body.includes),
        body.image,
        JSON.stringify(body.related),
        body.published ? 1 : 0,
        stamp,
      ],
    )
    await logActivity('service', `Created service ${body.id}`)
    const row = await queryOne('SELECT * FROM services WHERE id = ?', [body.id])
    res.status(201).json(mapService(row!))
  }),
)
