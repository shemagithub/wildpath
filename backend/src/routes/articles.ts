import { Router } from 'express'
import { z } from 'zod'
import { execute, logActivity, nowIso, query, queryOne } from '../db/index.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler, mapArticle } from '../utils/http.js'

export const articlesRouter = Router()

articlesRouter.get(
  '/admin/all',
  requireAuth,
  asyncHandler(async (_req, res) => {
    const rows = await query('SELECT * FROM articles ORDER BY `date` DESC')
    res.json(rows.map(mapArticle))
  }),
)

articlesRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const category = typeof req.query.category === 'string' ? req.query.category : ''
    let sql = 'SELECT * FROM articles WHERE published = 1'
    const params: unknown[] = []
    if (category && category !== 'All') {
      sql += ' AND category = ?'
      params.push(category)
    }
    sql += ' ORDER BY `date` DESC'
    const rows = await query(sql, params)
    res.json(rows.map(mapArticle))
  }),
)

articlesRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const row = await queryOne('SELECT * FROM articles WHERE id = ?', [req.params.id])
    if (!row || !row.published) {
      return res.status(404).json({ error: 'Article not found' })
    }
    res.json(mapArticle(row))
  }),
)

const articleBody = z.object({
  id: z.string().min(1).optional(),
  title: z.string().min(1),
  excerpt: z.string().min(1),
  category: z.string().min(1),
  readMinutes: z.coerce.number().int().min(1),
  date: z.string().min(1),
  image: z.string().min(1),
  body: z.array(z.string()).min(1),
  published: z.boolean().default(true),
})

articlesRouter.put(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = articleBody.parse(req.body)
    const existing = await queryOne('SELECT id FROM articles WHERE id = ?', [req.params.id])
    if (!existing) return res.status(404).json({ error: 'Article not found' })
    const stamp = nowIso()
    await execute(
      `UPDATE articles SET
        title = ?, excerpt = ?, category = ?, read_minutes = ?, \`date\` = ?, image = ?,
        body_json = CAST(? AS JSON), published = ?, updated_at = ?
       WHERE id = ?`,
      [
        body.title,
        body.excerpt,
        body.category,
        body.readMinutes,
        body.date,
        body.image,
        JSON.stringify(body.body),
        body.published ? 1 : 0,
        stamp,
        req.params.id,
      ],
    )
    await logActivity('article', `Updated article ${req.params.id}`)
    const row = await queryOne('SELECT * FROM articles WHERE id = ?', [req.params.id])
    res.json(mapArticle(row!))
  }),
)

articlesRouter.post(
  '/',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = articleBody.extend({ id: z.string().min(1) }).parse(req.body)
    const stamp = nowIso()
    await execute(
      `INSERT INTO articles (
        id, title, excerpt, category, read_minutes, \`date\`, image, body_json, published, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, CAST(? AS JSON), ?, ?)`,
      [
        body.id,
        body.title,
        body.excerpt,
        body.category,
        body.readMinutes,
        body.date,
        body.image,
        JSON.stringify(body.body),
        body.published ? 1 : 0,
        stamp,
      ],
    )
    await logActivity('article', `Created article ${body.id}`)
    const row = await queryOne('SELECT * FROM articles WHERE id = ?', [body.id])
    res.status(201).json(mapArticle(row!))
  }),
)
