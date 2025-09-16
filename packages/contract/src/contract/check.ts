import { oc } from "@orpc/contract";
import { z } from "zod";
import { SessionUserSchema } from "../schemas/session";

export const HealthCheck = oc.output(z.literal("OK"));

export const PrivateData = oc
  // mark as requiring auth via meta for adapters/middleware
  .meta({ auth: "required" as const })
  .output(
    z.object({
      message: z.literal("This is private"),
      user: SessionUserSchema,
    })
  );
