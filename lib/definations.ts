import z from "zod"

export const SessionPayload_Schema = z.object({
  id:z.number(),
  role:z.string(),
  expiresAt:z.date(),
})

