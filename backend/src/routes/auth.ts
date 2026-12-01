import { Router } from 'express'
import bcrypt from 'bcryptjs'
import type { RowDataPacket } from 'mysql2/promise'
import { z } from 'zod'
import { logActivity, queryOne } from '../db/index.js'
import { requireAuth, signToken } from '../middleware/auth.js'
import { asyncHandler } from '../utils/http.js'

export const authRouter = Router()

authRouter.post(
  '/login',
  asyncHandler(async (req, res) => {
    const body = z
      .object({ username: z.string().min(1), password: z.string().min(1) })
      .parse(req.body)

    const admin = await queryOne<
      RowDataPacket & { id: number; username: string; password_hash: string }
    >('SELECT id, username, password_hash FROM admins WHERE username = ?', [body.username])

    if (!admin || !bcrypt.compareSync(body.password, admin.password_hash)) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const token = signToken({ sub: String(admin.id), username: admin.username })
    await logActivity('auth', `Admin ${admin.username} signed in`)
    res.json({ token, username: admin.username })
  }),
)

authRouter.get(
  '/me',
  requireAuth,
  asyncHandler(async (req, res) => {
    res.json({ username: req.admin?.username })
  }),
)
