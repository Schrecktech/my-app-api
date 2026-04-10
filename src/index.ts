import { OpenAPIHono } from '@hono/zod-openapi';
import { profileRoutes } from './routes/profile.js';
import { activityRoutes } from './routes/activity.js';
import { settingsRoutes } from './routes/settings.js';

const app = new OpenAPIHono();

// Mount routes
app.route('/api/v1', profileRoutes);
app.route('/api/v1', activityRoutes);
app.route('/api/v1', settingsRoutes);

// OpenAPI documentation endpoint
app.doc('/api/v1/openapi.json', {
  openapi: '3.1.0',
  info: {
    title: 'my-app API',
    version: '0.1.0',
    description: 'Read-only API for my-app mobile application',
  },
});

// Health check
app.get('/health', (c) => c.json({ status: 'ok' }));

export default app;
