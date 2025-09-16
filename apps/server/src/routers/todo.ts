import { eq } from "drizzle-orm";
import { todo } from "../db/schema/todo";
import { publicProcedure } from "../lib/orpc";

export const getAllTodos = publicProcedure.todo.getAll.handler(
  async ({ context }) => {
    return await context.db.select().from(todo);
  }
);

export const createTodo = publicProcedure.todo.create.handler(
  async ({ context, input }) => {
    return await context.db.insert(todo).values({ text: input.text });
  }
);

export const toggleTodo = publicProcedure.todo.toggle.handler(
  async ({ context, input }) => {
    return await context.db
      .update(todo)
      .set({ completed: input.completed })
      .where(eq(todo.id, input.id));
  }
);

export const deleteTodo = publicProcedure.todo.delete.handler(
  async ({ context, input }) => {
    return await context.db.delete(todo).where(eq(todo.id, input.id));
  }
);
