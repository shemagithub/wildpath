import { Router } from 'express'
import { z } from 'zod'
import { execute, logActivity, nowIso, parseJson, query } from '../db/index.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../utils/http.js'

export const systemsRouter = Router()

systemsRouter.get(
  '/public',
  asyncHandler(async (_req, res) => {
    const flags = await query<{ key: string; enabled: number } & Record<string, unknown>>(
      'SELECT `key`, enabled FROM system_flags',
    )
    const flagMap = Object.fromEntries(flags.map((f) => [String(f.key), Boolean(f.enabled)]))

    const dawnRegions = (await query('SELECT * FROM dawn_regions')).map((r) => ({
      id: r.id,
      name: r.name,
      country: r.country,
      peak: parseJson<number[]>(r.peak_json, []),
      chorus: { start: r.chorus_start, end: r.chorus_end },
      highlight: r.highlight,
    }))

    const speciesSignals = await query(
      'SELECT name, `call`, habitat, season, rarity FROM species_signals ORDER BY sort_order ASC',
    )
    const habitatMetrics = await query('SELECT id, label, value, unit FROM habitat_metrics')
    const pathModules = await query(
      'SELECT id, label, days, eco, `type` FROM path_modules WHERE published = 1 ORDER BY sort_order ASC',
    )

    res.json({
      flags: flagMap,
      dawnRegions,
      speciesSignals,
      habitatMetrics,
      pathModules,
    })
  }),
)

systemsRouter.get(
  '/admin',
  requireAuth,
  asyncHandler(async (_req, res) => {
    const flags = await query('SELECT `key`, enabled, updated_at FROM system_flags')
    const dawnRegions = (await query('SELECT * FROM dawn_regions')).map((r) => ({
      id: r.id,
      name: r.name,
      country: r.country,
      peak: parseJson<number[]>(r.peak_json, []),
      chorus: { start: r.chorus_start, end: r.chorus_end },
      highlight: r.highlight,
    }))
    const speciesSignals = await query('SELECT * FROM species_signals ORDER BY sort_order ASC')
    const habitatMetrics = await query('SELECT * FROM habitat_metrics')
    const pathModules = await query('SELECT * FROM path_modules ORDER BY sort_order ASC')

    res.json({ flags, dawnRegions, speciesSignals, habitatMetrics, pathModules })
  }),
)

systemsRouter.patch(
  '/flags/:key',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = z.object({ enabled: z.boolean() }).parse(req.body)
    const stamp = nowIso()
    const result = await execute(
      'UPDATE system_flags SET enabled = ?, updated_at = ? WHERE `key` = ?',
      [body.enabled ? 1 : 0, stamp, req.params.key],
    )
    if (!result.affectedRows) return res.status(404).json({ error: 'Flag not found' })
    await logActivity('system', `Flag ${req.params.key} set to ${body.enabled ? 'on' : 'off'}`)
    res.json({ key: req.params.key, enabled: body.enabled, updatedAt: stamp })
  }),
)

systemsRouter.put(
  '/dawn/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = z
      .object({
        name: z.string(),
        country: z.string(),
        peak: z.array(z.number().int().min(1).max(12)),
        chorus: z.object({ start: z.string(), end: z.string() }),
        highlight: z.string(),
      })
      .parse(req.body)
    await execute(
      `UPDATE dawn_regions SET name = ?, country = ?, peak_json = CAST(? AS JSON),
       chorus_start = ?, chorus_end = ?, highlight = ?
       WHERE id = ?`,
      [
        body.name,
        body.country,
        JSON.stringify(body.peak),
        body.chorus.start,
        body.chorus.end,
        body.highlight,
        req.params.id,
      ],
    )
    await logActivity('system', `Updated dawn region ${req.params.id}`)
    res.json({ id: req.params.id, ...body })
  }),
)

systemsRouter.put(
  '/habitat/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = z
      .object({ label: z.string(), value: z.coerce.number(), unit: z.string() })
      .parse(req.body)
    const stamp = nowIso()
    await execute(
      'UPDATE habitat_metrics SET label = ?, value = ?, unit = ?, updated_at = ? WHERE id = ?',
      [body.label, body.value, body.unit, stamp, req.params.id],
    )
    await logActivity('system', `Updated habitat metric ${req.params.id}`, body)
    res.json({ id: req.params.id, ...body, updatedAt: stamp })
  }),
)

systemsRouter.put(
  '/path-modules/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = z
      .object({
        label: z.string(),
        days: z.coerce.number().int().min(1),
        eco: z.coerce.number().int().min(1).max(10),
        type: z.string(),
        published: z.boolean().default(true),
      })
      .parse(req.body)
    await execute(
      `UPDATE path_modules SET label = ?, days = ?, eco = ?, \`type\` = ?, published = ? WHERE id = ?`,
      [body.label, body.days, body.eco, body.type, body.published ? 1 : 0, req.params.id],
    )
    await logActivity('system', `Updated path module ${req.params.id}`)
    res.json({ id: req.params.id, ...body })
  }),
)

systemsRouter.put(
  '/species/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const body = z
      .object({
        name: z.string(),
        call: z.string(),
        habitat: z.string(),
        season: z.string(),
        rarity: z.string(),
      })
      .parse(req.body)
    await execute(
      `UPDATE species_signals SET name = ?, \`call\` = ?, habitat = ?, season = ?, rarity = ? WHERE id = ?`,
      [body.name, body.call, body.habitat, body.season, body.rarity, Number(req.params.id)],
    )
    await logActivity('system', `Updated species signal #${req.params.id}`)
    res.json({ id: Number(req.params.id), ...body })
  }),
)
