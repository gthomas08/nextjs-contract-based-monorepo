import { z } from "zod";

export const TodoSchema = z.object({
  id: z.number().int(),
  text: z.string(),
  completed: z.boolean(),
});
