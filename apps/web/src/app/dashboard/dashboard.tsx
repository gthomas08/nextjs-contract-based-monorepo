"use client";
import type { Contract } from "@next-monorepo/contract";
import type { InferContractRouterOutputs } from "@orpc/contract";
import { useQuery } from "@tanstack/react-query";
import { orpc } from "@/utils/orpc";

export default function Dashboard() {
  type Outputs = InferContractRouterOutputs<Contract>;
  const privateData = useQuery<Outputs["privateData"]>(
    orpc.privateData.queryOptions()
  );

  return <p>API: {privateData.data?.message}</p>;
}
