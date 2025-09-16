import { contract } from "@next-monorepo/contract";
import type { RouterClient } from "@orpc/server";
import { implement, ORPCError } from "@orpc/server";
import type { Context } from "../lib/context";
import { todoRouter } from "./todo";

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
  todo: todoRouter,
});

export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<typeof appRouter>;
