import { contract } from "@next-monorepo/contract";
import type { RouterClient } from "@orpc/server";
import { implement } from "@orpc/server";
import type { Context } from "../lib/context";
import { healthCheck, privateData } from "./check";
import { createTodo, deleteTodo, getAllTodos, toggleTodo } from "./todo";

const os = implement(contract).$context<Context>();

export const appRouter = os.router({
  healthCheck,
  privateData,
  todo: {
    getAll: getAllTodos,
    create: createTodo,
    toggle: toggleTodo,
    delete: deleteTodo,
  },
});

export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<typeof appRouter>;
