# my-app-api

Read-only REST API for the [my-app](https://github.com/Schrecktech/my-app) mobile application.

Built with [Hono](https://hono.dev) + [Zod OpenAPI](https://github.com/honojs/middleware/tree/main/packages/zod-openapi) on Node.js.

## Quick Start

```bash
npm install
npm run dev
```

Server runs at http://localhost:3000. OpenAPI spec at http://localhost:3000/api/v1/openapi.json.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| GET | `/api/v1/profile` | User profile |
| GET | `/api/v1/activity/messages` | Messages |
| GET | `/api/v1/activity/transactions` | Transactions |
| GET | `/api/v1/activity/security` | Security events |
| GET | `/api/v1/settings` | User settings |
| GET | `/api/v1/settings/languages` | Available languages |
| GET | `/api/v1/openapi.json` | OpenAPI 3.1 spec |

## License

MIT
