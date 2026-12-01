import type { Request, Response, NextFunction } from 'express'
import { parseJson } from '../db/index.js'

export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>,
) {
  return (req: Request, res: Response, next: NextFunction) => {
    fn(req, res, next).catch(next)
  }
}

export function mapService(row: Record<string, unknown>) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    summary: row.summary,
    detail: row.detail,
    duration: row.duration,
    group: row.group_size,
    priceFrom: Number(row.price_from),
    currency: row.currency,
    includes: parseJson<string[]>(row.includes_json, []),
    image: row.image,
    related: parseJson<string[]>(row.related_json, []),
    published: Boolean(row.published),
    updatedAt: row.updated_at,
  }
}

export function mapArticle(row: Record<string, unknown>) {
  return {
    id: row.id,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category,
    readMinutes: Number(row.read_minutes),
    date: row.date,
    image: row.image,
    body: parseJson<string[]>(row.body_json, []),
    published: Boolean(row.published),
    updatedAt: row.updated_at,
  }
}
