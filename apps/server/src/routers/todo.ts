import { contract } from "@next-monorepo/contract";
import { implement } from "@orpc/server";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { todo } from "../db/schema/todo";
import type { Context } from "../lib/context";

const os = implement(contract).$context<Context>();

export const todoRouter = {
  getAll: os.todo.getAll.handler(async () => {
    return await db.select().from(todo);
  }),
  create: os.todo.create.handler(
    async ({ input }: { input: { text: string } }) => {
      return await db.insert(todo).values({ text: input.text });
    }
  ),
  toggle: os.todo.toggle.handler(
    async ({ input }: { input: { id: number; completed: boolean } }) => {
      return await db
        .update(todo)
        .set({ completed: input.completed })
        .where(eq(todo.id, input.id));
    }
  ),
  delete: os.todo.delete.handler(
    async ({ input }: { input: { id: number } }) => {
      return await db.delete(todo).where(eq(todo.id, input.id));
    }
  ),
};

export type TodoRouter = typeof todoRouter;
