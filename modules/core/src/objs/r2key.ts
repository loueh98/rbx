import { zeta } from "../zeta"
import { uuidv4 } from "./uuid"

const EXTS = {
  IMG: ["jpeg", "jpg", "png", "webp"],
} as const

const baseRgx = /^(?:[a-z0-9_-]+\/)+$/

const escrgx = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

/** Min & max can be equal, always returns range. */
function handleRange(base: number, lens: number[]) {
  const fixed = base + uuidv4.len + 1
  return { min: fixed + Math.min(...lens), max: fixed + Math.max(...lens) }
}

function buildKey(base: string, exts: readonly string[]) {
  if (!baseRgx.test(base)) throw new Error(`Invalid R2Key base ${base}`)

  const ztKey = zeta.strRangeRgx(
    handleRange(
      base.length,
      exts.map((e) => e.length)
    ),
    new RegExp(
      `^${escrgx(base)}${uuidv4.rgx.source}\\.(?:${exts.map(escrgx).join("|")})$`
    )
  )

  return {
    base,
    exts,
    range: ztKey.range,
    rgx: ztKey.rgx,
    schema: ztKey.schema,
  } as const
}

export const aviKey = buildKey("users/avi/", EXTS.IMG)
