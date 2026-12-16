import { z } from "zod"

export const zUserRow = z.strictObject({
  id: z.int().positive(),
  name: z.string(),
  email: z.email().lowercase(),
  username: z.string().lowercase(),
  passwordHash: z.string(),
  countryCode: z.string().nullable(),
  aviKey: z.string().nullable(),
  admin: z.boolean(),
  createdAt: z.int().positive(),
})

export type UserRow = z.infer<typeof zUserRow>

export const zUserSession = z.strictObject({
  tokenHash: z.string(),
  userId: zUserRow.shape.id,
  createdAt: z.int().positive(),
  expiresAt: z.int().positive(),
})

export type UserSession = z.infer<typeof zUserSession>
