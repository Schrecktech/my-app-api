import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';

const MessageSchema = z.object({
  id: z.string().openapi({ example: 'msg-001' }),
  title: z.string().openapi({ example: 'Welcome!' }),
  body: z.string().openapi({ example: 'Thanks for joining.' }),
  read: z.boolean().openapi({ example: false }),
  createdAt: z.string().datetime().openapi({ example: '2026-04-10T12:00:00Z' }),
}).openapi('Message');

const TransactionSchema = z.object({
  id: z.string().openapi({ example: 'txn-001' }),
  description: z.string().openapi({ example: 'Order #1234' }),
  amount: z.number().openapi({ example: 12.99 }),
  currency: z.string().openapi({ example: 'USD' }),
  status: z.enum(['completed', 'pending', 'refunded']).openapi({ example: 'completed' }),
  createdAt: z.string().datetime().openapi({ example: '2026-04-10T12:00:00Z' }),
}).openapi('Transaction');

const SecurityEventSchema = z.object({
  id: z.string().openapi({ example: 'sec-001' }),
  event: z.string().openapi({ example: 'login' }),
  ipAddress: z.string().openapi({ example: '192.168.1.1' }),
  device: z.string().openapi({ example: 'iPhone 16' }),
  createdAt: z.string().datetime().openapi({ example: '2026-04-10T12:00:00Z' }),
}).openapi('SecurityEvent');

const getMessages = createRoute({
  method: 'get',
  path: '/activity/messages',
  tags: ['Activity'],
  summary: 'List messages',
  responses: {
    200: {
      content: { 'application/json': { schema: z.array(MessageSchema) } },
      description: 'List of messages',
    },
  },
});

const getTransactions = createRoute({
  method: 'get',
  path: '/activity/transactions',
  tags: ['Activity'],
  summary: 'List transactions',
  responses: {
    200: {
      content: { 'application/json': { schema: z.array(TransactionSchema) } },
      description: 'List of transactions',
    },
  },
});

const getSecurityHistory = createRoute({
  method: 'get',
  path: '/activity/security',
  tags: ['Activity'],
  summary: 'List security events',
  responses: {
    200: {
      content: { 'application/json': { schema: z.array(SecurityEventSchema) } },
      description: 'List of security events',
    },
  },
});

export const activityRoutes = new OpenAPIHono()
  .openapi(getMessages, (c) => {
    return c.json([]);
  })
  .openapi(getTransactions, (c) => {
    return c.json([]);
  })
  .openapi(getSecurityHistory, (c) => {
    return c.json([]);
  });
