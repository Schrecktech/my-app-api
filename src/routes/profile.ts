import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';

const ProfileSchema = z.object({
  memberId: z.string().openapi({ example: 'MBR-000-000-001' }),
  displayName: z.string().openapi({ example: 'Jane Doe' }),
  email: z.string().email().openapi({ example: 'jane@example.com' }),
  phone: z.string().openapi({ example: '(555) 123-4567' }),
  avatarUrl: z.string().nullable().openapi({ example: null }),
}).openapi('Profile');

const getProfile = createRoute({
  method: 'get',
  path: '/profile',
  tags: ['Profile'],
  summary: 'Get current user profile',
  responses: {
    200: {
      content: { 'application/json': { schema: ProfileSchema } },
      description: 'User profile',
    },
  },
});

export const profileRoutes = new OpenAPIHono().openapi(getProfile, (c) => {
  return c.json({
    memberId: 'MBR-000-000-001',
    displayName: 'Jane Doe',
    email: 'jane@example.com',
    phone: '(555) 123-4567',
    avatarUrl: null,
  });
});
