import { oc } from "@orpc/contract";
import { z } from "zod";
import { TodoSchema } from "../schemas/todo";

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
