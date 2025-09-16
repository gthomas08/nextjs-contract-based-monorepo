# @next-monorepo/contract

A single source of truth for our oRPC API contract. It defines operations, input/output schemas, error semantics, and auth metadata, and is consumed by both server and web.

## Install

This package is a workspace dependency. In other packages:

```json
{
  "dependencies": { "@next-monorepo/contract": "workspace:*" }
}
```

## Contract

- Namespace: `healthCheck`, `privateData`, `todo.{getAll,create,toggle,delete}`
- Schemas: Zod schemas exported for reuse
- Auth: `privateData` is annotated with `meta({ auth: "required" })`
- Transport: Contract is transport-agnostic; server uses HTTP RPC and OpenAPI adapters

## Server bindings

```ts
import { implement } from "@orpc/server";
import { contract } from "@next-monorepo/contract";

const os = implement(contract).$context<Context>();

export const appRouter = os.router({
  // ...handlers
});
```

Routers, validation, coercion, and error normalization are driven by the contract. Prefer throwing `new ORPCError(code)` for standardized errors.

## Client

```ts
import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { ContractRouterClient } from "@orpc/contract";
import type { Contract } from "@next-monorepo/contract";

const link = new RPCLink({ url: `${SERVER_URL}/rpc` });
export const client: ContractRouterClient<Contract> = createORPCClient(link);
```

Works with `@orpc/tanstack-query` utilities.

## Versioning policy

- Follow semver. Breaking schema or behavior changes require a major bump.
- Additive (new procedures/fields) changes are minor.
- Bugfixes and doc updates are patch.

Consider composing sub-routers (`v1`, `v2`) to support multiple versions concurrently.

## Extending the contract

1. Add new procedure builders in `src/index.ts` using `oc` and Zod.
2. Export them via `contract` object with clear namespacing.
3. Implement on the server using the returned `os` implementer.
4. No additional client code; types flow automatically.

## Testing

- Type surface: import `Contract` and assert key paths compile.
- Server conformance: create handlers via `implement(contract)` and ensure type safety.
- E2E: call through `@orpc/client` with a test server.
