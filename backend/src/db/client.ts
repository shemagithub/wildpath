import mysql, { type Pool, type ResultSetHeader, type RowDataPacket } from 'mysql2/promise'
import { config } from '../config.js'

let pool: Pool | null = null

export function getPool() {
  if (!pool) throw new Error('Database not initialized')
  return pool
}

export async function createPool() {
  const bootstrap = await mysql.createConnection({
    host: config.mysql.host,
    port: config.mysql.port,
    user: config.mysql.user,
    password: config.mysql.password,
    multipleStatements: true,
  })
  await bootstrap.query(
    `CREATE DATABASE IF NOT EXISTS \`${config.mysql.database}\`
     CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  )
  await bootstrap.end()

  pool = mysql.createPool({
    host: config.mysql.host,
    port: config.mysql.port,
    user: config.mysql.user,
    password: config.mysql.password,
    database: config.mysql.database,
    waitForConnections: true,
    connectionLimit: 10,
    namedPlaceholders: false,
    timezone: 'Z',
    dateStrings: true,
  })

  return pool
}

export async function query<T extends RowDataPacket = RowDataPacket>(
  sql: string,
  params: unknown[] = [],
): Promise<T[]> {
  const [rows] = await getPool().execute<T[]>(sql, params)
  return rows
}

export async function queryOne<T extends RowDataPacket = RowDataPacket>(
  sql: string,
  params: unknown[] = [],
): Promise<T | undefined> {
  const rows = await query<T>(sql, params)
  return rows[0]
}

export async function execute(sql: string, params: unknown[] = []): Promise<ResultSetHeader> {
  const [result] = await getPool().execute<ResultSetHeader>(sql, params)
  return result
}

export async function closeDb() {
  if (pool) {
    await pool.end()
    pool = null
  }
}

export function nowIso() {
  return new Date().toISOString()
}

export async function logActivity(
  kind: string,
  message: string,
  meta: Record<string, unknown> = {},
) {
  await execute(
    `INSERT INTO activity_log (kind, message, meta_json, created_at) VALUES (?, ?, CAST(? AS JSON), ?)`,
    [kind, message, JSON.stringify(meta), nowIso()],
  )
}

export function parseJson<T>(value: unknown, fallback: T): T {
  if (value == null) return fallback
  if (typeof value === 'object') return value as T
  try {
    return JSON.parse(String(value)) as T
  } catch {
    return fallback
  }
}
