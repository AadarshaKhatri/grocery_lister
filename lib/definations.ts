import z from "zod"

export const SessionPayload_Schema = z.object({
  id:z.string(),
  role:z.string(),
  expiresAt:z.date(),
})

