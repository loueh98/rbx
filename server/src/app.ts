import { Hono } from "hono"
import { APP_NAME } from "@rbx/core"

const app = new Hono().get("/health", (c) =>
  c.json({ ok: true, name: APP_NAME })
)

export default app
