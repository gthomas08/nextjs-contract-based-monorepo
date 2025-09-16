import { contract } from "@next-monorepo/contract";
import type { RouterClient } from "@orpc/server";
import { implement } from "@orpc/server";
import type { Context } from "../lib/context";
import { checkRouter } from "./check";
import { todoRouter } from "./todo";

const os = implement(contract).$context<Context>();

export const appRouter = os.router({
  ...checkRouter,
  todo: todoRouter,
});

export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<typeof appRouter>;
