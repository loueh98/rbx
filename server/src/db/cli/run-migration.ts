import { applyMigration, db } from "../sqlite"

applyMigration(db)

db.$client.close()

console.log("Migrations applied")
