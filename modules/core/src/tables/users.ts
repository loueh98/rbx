import { z } from "zod"
import { country } from "../objs/countries"
import { email } from "../objs/email"
import { legalName } from "../objs/legalname"
import { passHash } from "../objs/passhash"
import { aviKey } from "../objs/r2key"
import { timestamp } from "../objs/timestamp"
import { tokenHash } from "../objs/tokenhash"
import { username } from "../objs/username"

/*
  TODO:
    - decide how to define generic tables / schema like
      id schema, base table with id & createdAt etc.
    - insert / create shapes.
*/

export const userRowSchema = z.strictObject({
  id: z.int().positive(),
  name: legalName.schema,
  email: email.schema,
  username: username.schema,
  passwordHash: passHash.schema,
  countryCode: country.schema.nullable(),
  aviKey: aviKey.schema.nullable(),
  admin: z.boolean(),
  createdAt: timestamp.schema,
})

export type UserRow = z.infer<typeof userRowSchema>

export const userSessionSchema = z.strictObject({
  tokenHash: tokenHash.schema,
  userId: userRowSchema.shape.id,
  createdAt: timestamp.schema,
  expiresAt: timestamp.schema,
})

export type UserSession = z.infer<typeof userSessionSchema>
