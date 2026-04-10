# ADR-0001: Hono + Zod OpenAPI for API Framework

**Status:** Accepted
**Date:** 2026-04-10

## Context

The my-app mobile application needs a read-only REST API backend. Requirements:
- OpenAPI spec auto-generated from code (not hand-written)
- Type-safe request/response validation
- Serverless-ready (AWS Lambda target)
- Cloud-agnostic (portable to other platforms)
- Low cost at low traffic
- MIT licensed, commercially friendly

## Decision

Use **Hono** as the web framework with **@hono/zod-openapi** for OpenAPI integration and **Zod** for schema validation.

### Why Hono over Fastify?

Both are MIT licensed. Hono was chosen because:
- Designed for serverless/edge from day one (~14KB vs ~2MB)
- Faster Lambda cold starts due to smaller bundle
- Native OpenAPI support via `@hono/zod-openapi`
- Runs on Lambda, Cloudflare Workers, Deno, Bun, and Node with minimal adapter changes
- Fastify is a Node server framework adapted to serverless; Hono is serverless-native

### Pattern: OpenAPI-first routes

Routes are defined with `createRoute()` specifying the OpenAPI metadata (path, method, schemas, tags), then implemented with a handler. The OpenAPI spec is generated automatically from these definitions.

```ts
const route = createRoute({
  method: 'get',
  path: '/resource',
  responses: { 200: { content: { 'application/json': { schema: MySchema } } } },
});

app.openapi(route, (c) => c.json(data));
```

## Consequences

- OpenAPI spec is always in sync with the code — no drift
- Zod schemas validate at runtime and generate TypeScript types at compile time
- Portable: switching from Lambda to a plain server is changing one adapter file
- The app export (`export default app`) works for both Lambda adapter and Node server
- Small community compared to Express/Fastify, but growing rapidly
