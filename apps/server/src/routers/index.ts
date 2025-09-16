import { contract } from "@next-monorepo/contract";
import type { RouterClient } from "@orpc/server";
import { implement, ORPCError } from "@orpc/server";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { todo } from "../db/schema/todo";
import type { Context } from "../lib/context";

const os = implement(contract).$context<Context>();

export const appRouter = os.router({
  healthCheck: os.healthCheck.handler(() => {
    return "OK";
  }),
  privateData: os.privateData.handler(({ context }: { context: Context }) => {
    if (!context.session?.user) {
      throw new ORPCError("UNAUTHORIZED");
    }
    return {
      message: "This is private",
      user: context.session.user,
    };
  }),
  todo: {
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
  },
});

export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<typeof appRouter>;
