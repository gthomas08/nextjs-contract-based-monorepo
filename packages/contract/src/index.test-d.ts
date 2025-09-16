import type {
  InferContractRouterInputs,
  InferContractRouterOutputs,
} from "@orpc/contract";
import type { Contract } from ".";

// This file is for type-level tests. It should compile without errors.

type Inputs = InferContractRouterInputs<Contract>;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
type _TodoToggleInput = Inputs["todo"]["toggle"]; // { id: number; completed: boolean }

type Outputs = InferContractRouterOutputs<Contract>;
// eslint-disable-next-line @typescript-eslint/no-unused-vars
type _PrivateDataOutput = Outputs["privateData"]; // { message: "This is private"; user?: { id: string; email?: string; name?: string } }
