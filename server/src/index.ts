import app from "./app"
import { applyMigration, db } from "./db/sqlite"

applyMigration(db)

const server = Bun.serve({
  port: Number(process.env.PORT) || 3000,
  fetch: app.fetch,
})

console.log(`rbx server listening on ${server.url}`)

async function shutdown() {
  await server.stop()
  db.$client.close()
  process.exit(0)
}

process.on("SIGINT", shutdown)
process.on("SIGTERM", shutdown)
