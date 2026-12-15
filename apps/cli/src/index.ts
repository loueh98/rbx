#!/usr/bin/env bun
import { parseArgs } from "node:util"
import { APP_NAME } from "@rbx/core"
import { hcWithType } from "@rbx/server"

const serverUrl = process.env.SERVER_ORIGIN ?? "http://localhost:3000"

const hc = hcWithType(serverUrl)

const usage = `
  Usage: ${APP_NAME} <command> [options]

  Commands:
    health    Check that the server is reachable

  Options:
    -h, --help
  `

const { values, positionals } = parseArgs({
  args: Bun.argv.slice(2),
  allowPositionals: true,
  options: {
    help: { type: "boolean", short: "h" },
  },
})

const [cmd] = positionals

if (values.help || !cmd) {
  console.log(usage)
  process.exit(0)
}

switch (cmd) {
  case "health": {
    try {
      const res = await hc.health.$get()
      console.log(await res.json())
    } catch (error) {
      console.error(`could not reach ${serverUrl}:`, (error as Error).message)
      process.exit(1)
    }
    break
  }
  default:
    console.error(`unknown command: ${cmd}\n\n${usage}`)
    process.exit(1)
}
