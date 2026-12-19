import { zeta } from "../zeta"

const passHashRgx = new RegExp(
  String.raw`^\$argon2id\$v=19\$m=[1-9]\d{3,5},t=[1-9],p=1` +
    String.raw`\$[A-Za-z0-9+/]{43}\$[A-Za-z0-9+/]{43}$`
)

const ztPassHash = zeta.strRangeRgx({ min: 117, max: 119 }, passHashRgx)

/**
 * App uses bun's built in hash fn.
 *
 * Mem & Time costs can change [m: 1_000 - 999_999, t: 1 - 9].
 *
 * Changing memCost can alter length, range & regex account for this.
 *
 * Parallelism [p=1] & Salt [32-byte, 43 chars] are fixed.
 */
export const passHash = {
  algo: "argon2id",
  memoryCost: 65_536,
  timeCost: 2,
  range: ztPassHash.range,
  rgx: ztPassHash.rgx,
  schema: ztPassHash.schema,
} as const
