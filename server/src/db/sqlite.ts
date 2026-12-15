import { Database } from "bun:sqlite"
import { drizzle } from "drizzle-orm/bun-sqlite"
import { migrate } from "drizzle-orm/bun-sqlite/migrator"
import { mkdirSync } from "node:fs"
import path from "node:path"

const SERVER_ROOT = path.resolve(import.meta.dir, "../..")

export const MEMORY = ":memory:"

export function createDb(file: string) {
  if (file !== MEMORY) mkdirSync(path.dirname(file), { recursive: true })

  const sqlite = new Database(file, { create: true, strict: true })

  sqlite.run("PRAGMA journal_mode = WAL")
  sqlite.run("PRAGMA busy_timeout = 5000")
  sqlite.run("PRAGMA foreign_keys = ON")

  return drizzle({ client: sqlite })
}

export type Db = ReturnType<typeof createDb>

export function applyMigration(db: Db) {
  db.$client.run("PRAGMA foreign_keys = OFF")
  try {
    migrate(db, { migrationsFolder: path.join(SERVER_ROOT, "drizzle") })
    const err = db.$client.query("PRAGMA foreign_key_check").all()
    if (err.length > 0) {
      throw new Error(`FK violations: ${JSON.stringify(err)}`)
    }
  } finally {
    db.$client.run("PRAGMA foreign_keys = ON")
  }
}

export const db = createDb(
  path.join(SERVER_ROOT, process.env.DB_PATH ?? "data/rbx.sqlite")
)
