import { protectedProcedure, publicProcedure } from "../lib/orpc";

export const checkRouter = {
  healthCheck: publicProcedure.healthCheck.handler(() => {
    return "OK";
  }),
  privateData: protectedProcedure.privateData.handler(({ context }) => ({
    message: "This is private",
    user: context.session?.user,
  })),
};

export type CheckRouter = typeof checkRouter;
