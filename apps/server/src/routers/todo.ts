import { eq } from "drizzle-orm";
import { db } from "../db";
import { todo } from "../db/schema/todo";
import { publicProcedure } from "../lib/orpc";

export const todoRouter = {
  getAll: publicProcedure.todo.getAll.handler(async () => {
    return await db.select().from(todo);
  }),
  create: publicProcedure.todo.create.handler(async ({ input }) => {
    return await db.insert(todo).values({ text: input.text });
  }),
  toggle: publicProcedure.todo.toggle.handler(async ({ input }) => {
    return await db
      .update(todo)
      .set({ completed: input.completed })
      .where(eq(todo.id, input.id));
  }),
  delete: publicProcedure.todo.delete.handler(async ({ input }) => {
    return await db.delete(todo).where(eq(todo.id, input.id));
  }),
};

export type TodoRouter = typeof todoRouter;
