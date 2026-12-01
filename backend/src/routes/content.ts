import { Router } from 'express'
import { z } from 'zod'
import { execute, logActivity, nowIso, parseJson, query } from '../db/index.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../utils/http.js'

export const contentRouter = Router()

contentRouter.get(
  '/site',
  asyncHandler(async (_req, res) => {
    const settings = await query<{ key: string; value_json: unknown } & Record<string, unknown>>(
      'SELECT `key`, value_json FROM site_settings',
    )
    const map: Record<string, unknown> = {}
    for (const row of settings) map[String(row.key)] = parseJson(row.value_json, null)

    const adventures = await query(
      'SELECT * FROM adventures WHERE published = 1 ORDER BY sort_order ASC',
    )
    const destinations = await query(
      'SELECT name, place, note, image FROM destinations ORDER BY sort_order ASC',
    )
    const conservationPoints = await query(
      'SELECT title, `text` FROM conservation_points ORDER BY sort_order ASC',
    )

    res.json({
      company: map.company,
      navLinks: map.navLinks,
      adventures,
      destinations,
      conservationPoints,
    })
  }),
)

contentRouter.get(
  '/admin/site',
  requireAuth,
  asyncHandler(async (_req, res) => {
    const settings = await query<
      { key: string; value_json: unknown; updated_at: string } & Record<string, unknown>
    >('SELECT `key`, value_json, updated_at FROM site_settings')
    const map: Record<string, unknown> = {}
    for (const row of settings) map[String(row.key)] = parseJson(row.value_json, null)

    res.json({
      company: map.company,
      navLinks: map.navLinks,
      adventures: await query('SELECT * FROM adventures ORDER BY sort_order ASC'),
      destinations: await query('SELECT * FROM destinations ORDER BY sort_order ASC'),
      conservationPoints: await query(
        'SELECT * FROM conservation_points ORDER BY sort_order ASC',
      ),
      updatedAt: settings[0]?.updated_at ?? null,
    })
  }),
)

contentRouter.put(
  '/admin/company',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = z
      .object({
        name: z.string(),
        tag: z.string(),
        fullName: z.string(),
        tagline: z.string(),
        email: z.string().email(),
        phone: z.string(),
        location: z.string(),
      })
      .parse(req.body)
    const stamp = nowIso()
    await execute(
      `INSERT INTO site_settings (\`key\`, value_json, updated_at)
       VALUES ('company', CAST(? AS JSON), ?) AS new
       ON DUPLICATE KEY UPDATE value_json = new.value_json, updated_at = new.updated_at`,
      [JSON.stringify(body), stamp],
    )
    await logActivity('content', 'Updated company settings')
    res.json(body)
  }),
)

contentRouter.put(
  '/admin/adventures/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = z
      .object({
        title: z.string(),
        summary: z.string(),
        detail: z.string(),
        image: z.string(),
        accent: z.string(),
        published: z.boolean().default(true),
      })
      .parse(req.body)
    await execute(
      `UPDATE adventures SET title = ?, summary = ?, detail = ?, image = ?, accent = ?, published = ?
       WHERE id = ?`,
      [
        body.title,
        body.summary,
        body.detail,
        body.image,
        body.accent,
        body.published ? 1 : 0,
        req.params.id,
      ],
    )
    await logActivity('content', `Updated adventure ${req.params.id}`)
    res.json({ id: req.params.id, ...body })
  }),
)

contentRouter.put(
  '/admin/conservation/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = z.object({ title: z.string(), text: z.string() }).parse(req.body)
    await execute('UPDATE conservation_points SET title = ?, `text` = ? WHERE id = ?', [
      body.title,
      body.text,
      Number(req.params.id),
    ])
    await logActivity('content', `Updated conservation point #${req.params.id}`)
    res.json({ id: Number(req.params.id), ...body })
  }),
)

contentRouter.put(
  '/admin/destinations/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = z
      .object({ name: z.string(), place: z.string(), note: z.string(), image: z.string() })
      .parse(req.body)
    await execute(
      'UPDATE destinations SET name = ?, place = ?, note = ?, image = ? WHERE id = ?',
      [body.name, body.place, body.note, body.image, Number(req.params.id)],
    )
    await logActivity('content', `Updated destination #${req.params.id}`)
    res.json({ id: Number(req.params.id), ...body })
  }),
)
