import { protectedProcedure, publicProcedure } from "../lib/orpc";

export const healthCheck = publicProcedure.healthCheck.handler(() => {
  return "OK";
});

export const privateData = protectedProcedure.privateData.handler(
  ({ context }) => ({
    message: "This is private",
    user: context.session?.user,
  })
);
