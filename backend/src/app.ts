import cors from 'cors'
import express from 'express'
import fs from 'node:fs'
import path from 'node:path'
import { config } from './config.js'
import { authRouter } from './routes/auth.js'
import { articlesRouter } from './routes/articles.js'
import { bookingsRouter } from './routes/bookings.js'
import { contentRouter } from './routes/content.js'
import { dashboardRouter } from './routes/dashboard.js'
import { enquiriesRouter } from './routes/enquiries.js'
import { servicesRouter } from './routes/services.js'
import { systemsRouter } from './routes/systems.js'

export function createApp() {
  const app = express()
  app.use(
    cors({
      origin: [config.corsOrigin, 'http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:5174', 'http://127.0.0.1:5174'],
      credentials: true,
    }),
  )
  app.use(express.json({ limit: '1mb' }))

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'wildpath-backend', time: new Date().toISOString() })
  })

  app.use('/api/auth', authRouter)
  app.use('/api/bookings', bookingsRouter)
  app.use('/api/enquiries', enquiriesRouter)
  app.use('/api/services', servicesRouter)
  app.use('/api/articles', articlesRouter)
  app.use('/api/content', contentRouter)
  app.use('/api/systems', systemsRouter)
  app.use('/api/dashboard', dashboardRouter)

  if (fs.existsSync(config.adminDist)) {
    app.use('/admin', express.static(config.adminDist))
    app.get('/admin/{*path}', (_req, res) => {
      res.sendFile(path.join(config.adminDist, 'index.html'))
    })
  }

  app.use(
    (
      err: unknown,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction,
    ) => {
      if (err && typeof err === 'object' && 'issues' in err) {
        return res.status(400).json({ error: 'Validation failed', details: (err as { issues: unknown }).issues })
      }
      console.error(err)
      res.status(500).json({ error: 'Internal server error' })
    },
  )

  return app
}
