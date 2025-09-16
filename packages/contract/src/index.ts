import { oc } from "@orpc/contract";
import { z } from "zod";

// Shared schemas
export const SessionUserSchema = z
  .object({
    id: z.string(),
    email: z.string().email().optional(),
    name: z.string().optional(),
  })
  .optional();

export const TodoSchema = z.object({
  id: z.number().int(),
  text: z.string(),
  completed: z.boolean(),
});

export const HealthCheck = oc.output(z.literal("OK"));

export const PrivateData = oc
  // mark as requiring auth via meta for adapters/middleware
  .meta({ auth: "required" as const })
  .output(
    z.object({
      message: z.literal("This is private"),
      user: SessionUserSchema,
    })
  );

export const TodoList = oc.output(z.array(TodoSchema));
export const TodoCreate = oc
  .input(z.object({ text: z.string().min(1) }))
  .output(z.unknown());
export const TodoToggle = oc
  .input(z.object({ id: z.number(), completed: z.boolean() }))
  .output(z.unknown());
export const TodoDelete = oc
  .input(z.object({ id: z.number() }))
  .output(z.unknown());

export const contract = {
  healthCheck: HealthCheck,
  privateData: PrivateData,
  todo: {
    getAll: TodoList,
    create: TodoCreate,
    toggle: TodoToggle,
    delete: TodoDelete,
  },
};

export type Contract = typeof contract;
