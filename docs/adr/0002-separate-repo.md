# ADR-0002: Separate Repository from Mobile App

**Status:** Accepted
**Date:** 2026-04-10

## Context

The my-app mobile application needs a backend API. The question is whether to use a monorepo (both app and API in one repo) or separate repos.

## Decision

Use **separate repositories**:
- `Schrecktech/my-app` — Expo React Native mobile app
- `Schrecktech/my-app-api` — Hono REST API

The OpenAPI spec (`/api/v1/openapi.json`) serves as the shared contract between the two.

### Why not a monorepo?

- **Deploy cycles differ.** The app goes through EAS build + App Store review (hours/days). The API deploys in seconds via Lambda. Coupling them creates unnecessary dependencies.
- **Toolchains differ.** Expo/React Native and Hono/Lambda have completely different dependency trees. A monorepo mixes them, inflating install times and risking conflicts.
- **The OpenAPI spec is the contract.** Shared types don't require shared source code — generate the client from the spec.
- **Easier to split than merge.** If separate repos prove wrong, `git subtree` merges them. Splitting a monorepo is painful.

## Consequences

- Each repo has its own CI, deploys, and dependency tree
- Shared types between app and API are maintained via the OpenAPI spec
- The mobile app can generate a typed API client from the spec
- No risk of Expo dependencies conflicting with backend dependencies
- Two repos to manage instead of one
