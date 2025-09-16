import { z } from "zod";

export const SessionUserSchema = z
  .object({
    id: z.string(),
    email: z.email().optional(),
    name: z.string().optional(),
  })
  .optional();
