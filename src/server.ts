import { serve } from '@hono/node-server';
import app from './index.js';

const port = Number(process.env.PORT ?? 3000);

console.log(`Server running at http://localhost:${port}`);
console.log(`OpenAPI spec at http://localhost:${port}/api/v1/openapi.json`);

serve({ fetch: app.fetch, port });
