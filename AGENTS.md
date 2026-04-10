# AGENTS.md

Context and instructions for AI coding agents working on this project.

## Project Overview

Read-only REST API for the **my-app** mobile application. Built with **Hono** + **Zod OpenAPI** on **Node.js**, designed for serverless deployment on **AWS Lambda + API Gateway**.

Serves profile, activity (messages, transactions, security), and settings data. OpenAPI spec auto-generated from Zod schemas.

## Build and Test Commands

```bash
# Install dependencies
npm install

# Start dev server (hot reload)
npm run dev

# Type-check
npm run typecheck

# Lint
npm run lint

# Build
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
  index.ts              # Hono app setup, route mounting, OpenAPI doc endpoint
  server.ts             # Node.js server entry (dev + production)
  routes/
    profile.ts          # GET /api/v1/profile
    activity.ts         # GET /api/v1/activity/messages, transactions, security
    settings.ts         # GET /api/v1/settings, settings/languages
docs/
  adr/                  # Architecture Decision Records
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| GET | `/api/v1/profile` | User profile |
| GET | `/api/v1/activity/messages` | Messages list |
| GET | `/api/v1/activity/transactions` | Transactions list |
| GET | `/api/v1/activity/security` | Security events |
| GET | `/api/v1/settings` | User settings |
| GET | `/api/v1/settings/languages` | Available languages |
| GET | `/api/v1/openapi.json` | OpenAPI 3.1 spec |

## Commit Messages (Conventional Commits)

All commits follow [Conventional Commits](https://www.conventionalcommits.org/) v1.0.0.

```
<type>(<scope>): <description>
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`
Scopes: `api`, `profile`, `activity`, `settings`, `auth`, `infra`, `docs`, `adr`

## Code Style Guidelines

- **TypeScript** — strict mode, no `any` unless unavoidable
- **Zod schemas** — all request/response types defined as Zod schemas with OpenAPI metadata
- **Route files** — one file per resource domain, exports an OpenAPIHono instance
- **OpenAPI first** — define the route with `createRoute()`, then implement the handler
- **No hardcoded strings** — response data comes from data layer (stubs for now)

## Architecture Decisions

See `docs/adr/` for recorded decisions:
- 0000: Use ADRs for architectural decisions
- 0001: Hono + Zod OpenAPI for API framework
- 0002: Separate repo from mobile app

## Backlog (Do Not Implement Unless Asked)

- AWS Lambda + API Gateway deployment
- DynamoDB data layer
- Authentication (Cognito or similar)
- Write endpoints (POST/PUT/DELETE)
- Rate limiting
- CORS configuration for production
- CI/CD pipeline
