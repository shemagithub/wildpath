import { createApp } from './app.js'
import { config } from './config.js'
import { closeDb, initDb } from './db/index.js'

async function main() {
  await initDb()
  const app = createApp()

  const server = app.listen(config.port, () => {
    console.log(`WildPath backend listening on http://127.0.0.1:${config.port}`)
    console.log(
      `MySQL ${config.mysql.host}:${config.mysql.port}/${config.mysql.database} · admin ${config.adminUser}`,
    )
    console.log(`Admin UI: http://127.0.0.1:${config.port}/admin`)
  })

  const shutdown = async () => {
    server.close()
    await closeDb()
    process.exit(0)
  }
  process.on('SIGINT', shutdown)
  process.on('SIGTERM', shutdown)
}

main().catch((err) => {
  console.error('Failed to start WildPath backend', err)
  process.exit(1)
})
