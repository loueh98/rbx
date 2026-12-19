import { zeta } from "../zeta"

/*
  TODO:
    - Improve documentation of rgx.
    - Add normalize fn.
*/

const legalNameRgx =
  /^'?\p{L}(?:(?:[\p{L}\p{M}' .,\u00B7-]|\u200C|\u200D|\u180E)*[\p{L}\p{M}.])?$/u

const ztLegalName = zeta.strRangeRgx({ min: 1, max: 128 }, legalNameRgx)

/** Accepts any scripts, limits punctuations, combining marks etc. */
export const legalName = {
  range: ztLegalName.range,
  rgx: ztLegalName.rgx,
  schema: ztLegalName.schema,
} as const
