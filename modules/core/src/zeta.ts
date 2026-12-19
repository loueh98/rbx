import { z } from "zod"

/*
  TODO:
    - tweak & formalize names, functionality.
    - decide on necessity of non-rgx strings.
*/

export type Range = { min: number; max: number }

export const zeta = {
  intRange: (range: Range) => {
    return { range, schema: intRange(range) }
  },
  strLen: (len: number) => {
    return { len, schema: strLen(len) }
  },
  strLenRgx: (len: number, rgx: RegExp) => {
    return { len, schema: strLen(len).regex(rgx), rgx }
  },
  strRange: (range: Range) => {
    return { range, schema: strRange(range) }
  },
  strRangeRgx: (range: Range, rgx: RegExp) => {
    return { range, schema: strRange(range).regex(rgx), rgx }
  },
} as const

function intRange(range: Range) {
  if (isValidRange({ range, allowNegative: true })) {
    return z.int().min(range.min).max(range.max)
  }
  throw new Error(err(range))
}

function strLen(len: number) {
  if (Number.isSafeInteger(len) && len >= 0) {
    return z.string().length(len)
  }
  throw new Error(err(len))
}

function strRange(range: Range) {
  if (isValidRange({ range, allowNegative: false })) {
    return z.string().min(range.min).max(range.max)
  }
  throw new Error(err(range))
}

function isValidRange({
  range,
  allowNegative,
}: {
  range: Range
  allowNegative: boolean
}) {
  return (
    Number.isSafeInteger(range.min) &&
    Number.isSafeInteger(range.max) &&
    range.min <= range.max &&
    (allowNegative || range.min >= 0)
  )
}

function err(val: number | Range) {
  if (typeof val === "number") {
    return `Invalid len ${val}`
  }
  return `Invalid range min ${val.min}, max ${val.max}`
}
