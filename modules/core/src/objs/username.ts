import { zeta } from "../zeta"

const usernameRgx = /^(?=.*[a-z])[a-z0-9](?:[a-z0-9]|_(?=[a-z0-9]))*$/

const ztUsername = zeta.strRangeRgx({ min: 3, max: 32 }, usernameRgx)

/**
 * 3 to 32 lowercase ASCII letters, numbers & '_'.
 *
 * No leading, trailing or consecutive '_'.
 *
 * TODO: add reserved username set.
 */
export const username = {
  range: ztUsername.range,
  rgx: ztUsername.rgx,
  schema: ztUsername.schema,
  normalize: (s: string) => s.normalize("NFKC").trim().toLowerCase(),
} as const
