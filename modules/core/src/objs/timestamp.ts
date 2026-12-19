import { zeta } from "../zeta"

const ztTimestamp = zeta.intRange({ min: 1, max: 10_000_000_000 })

/** All values are in seconds. */
export const timestamp = {
  range: ztTimestamp.range,
  schema: ztTimestamp.schema,
  oneHour: 60 * 60,
  oneWeek: 7 * 24 * 60 * 60,
  now: () => Math.floor(Date.now() / 1_000),
  date: (timestamp: number) => new Date(timestamp * 1_000),
} as const
