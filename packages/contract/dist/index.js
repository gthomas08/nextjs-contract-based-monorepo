// src/index.ts
import { oc } from "@orpc/contract";
import { z } from "zod";
var SessionUserSchema = z.object({
  id: z.string(),
  email: z.string().email().optional(),
  name: z.string().optional()
}).optional();
var TodoSchema = z.object({
  id: z.number().int(),
  text: z.string(),
  completed: z.boolean()
});
var HealthCheck = oc.output(z.literal("OK"));
var PrivateData = oc.meta({ auth: "required" }).output(
  z.object({
    message: z.literal("This is private"),
    user: SessionUserSchema
  })
);
var TodoList = oc.output(z.array(TodoSchema));
var TodoCreate = oc.input(z.object({ text: z.string().min(1) })).output(z.unknown());
var TodoToggle = oc.input(z.object({ id: z.number(), completed: z.boolean() })).output(z.unknown());
var TodoDelete = oc.input(z.object({ id: z.number() })).output(z.unknown());
var contract = {
  healthCheck: HealthCheck,
  privateData: PrivateData,
  todo: {
    getAll: TodoList,
    create: TodoCreate,
    toggle: TodoToggle,
    delete: TodoDelete
  }
};
export {
  HealthCheck,
  PrivateData,
  SessionUserSchema,
  TodoCreate,
  TodoDelete,
  TodoList,
  TodoSchema,
  TodoToggle,
  contract
};
