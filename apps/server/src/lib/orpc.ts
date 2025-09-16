import { contract } from "@next-monorepo/contract";
import { implement, ORPCError } from "@orpc/server";
import type { Context } from "./context";

export const o = implement(contract).$context<Context>();

export const publicProcedure = o;

const requireAuth = o.middleware(({ context, next }) => {
  if (!context.session?.user) {
    throw new ORPCError("UNAUTHORIZED");
  }
  return next({ context });
});

export const protectedProcedure = publicProcedure.use(requireAuth);
