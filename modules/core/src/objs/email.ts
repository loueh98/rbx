import { zeta } from "../zeta"

const LOCAL = /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*/
const DOMAIN = /(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}/

const emailRgx = new RegExp(
  `^(?=.{6,254}$)(?=[^@]{1,64}@)${LOCAL.source}@${DOMAIN.source}$`
)

const ztEmail = zeta.strRangeRgx({ min: 6, max: 254 }, emailRgx)

/** Lowercase ASCII, dot & plus addressing. */
export const email = {
  range: ztEmail.range,
  rgx: ztEmail.rgx,
  schema: ztEmail.schema,
  normalize: (s: string) => s.normalize("NFC").trim().toLowerCase(),
} as const
