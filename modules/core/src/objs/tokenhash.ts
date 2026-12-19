import { zeta } from "../zeta"

const ztTokenHash = zeta.strLenRgx(64, /^[0-9a-f]{64}$/)

/** Sha256. */
export const tokenHash = {
  variant: "hex",
  len: ztTokenHash.len,
  rgx: ztTokenHash.rgx,
  schema: ztTokenHash.schema,
} as const
