import { contract } from "@next-monorepo/contract";
import { implement, ORPCError } from "@orpc/server";
import { db as drizzleDb } from "../db";
import type { Context } from "./context";

export const o = implement(contract).$context<Context>();

/**
 * Injects a database instance into the ORPC context.
 * Uses dedupe pattern to avoid re-creating the db when already present.
 */
export const dbProviderMiddleware = o
  .$context<{ db?: typeof drizzleDb }>()
  .middleware(({ context, next }) => {
    const db = context.db ?? drizzleDb;
    return next({
      context: { db },
    });
  });

export const publicProcedure = o.use(dbProviderMiddleware);

const requireAuth = o.middleware(({ context, next }) => {
  if (!context.session?.user) {
    throw new ORPCError("UNAUTHORIZED");
  }
  return next({ context });
});

export const protectedProcedure = publicProcedure.use(requireAuth);
