import { zeta } from "../zeta"

const version = 4
const variant = "89ab"

const uuidRgx = new RegExp(
  `[0-9a-f]{8}-[0-9a-f]{4}-${version}[0-9a-f]{3}-[${variant}][0-9a-f]{3}-[0-9a-f]{12}`
)
const uuidRgxExact = new RegExp(`^${uuidRgx.source}$`)

const ztUuid = zeta.strLenRgx(36, uuidRgxExact)

/** Rgx is anchorless, schema uses rgxExact [anchored]. */
export const uuidv4 = {
  len: ztUuid.len,
  rgx: uuidRgx,
  rgxExact: ztUuid.rgx,
  schema: ztUuid.schema,
} as const
