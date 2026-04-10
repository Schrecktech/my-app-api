import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';

const SettingsSchema = z.object({
  darkMode: z.boolean().openapi({ example: false }),
  pushNotifications: z.boolean().openapi({ example: true }),
  emailNotifications: z.boolean().openapi({ example: false }),
  language: z.string().nullable().openapi({ example: null, description: 'null = device default' }),
}).openapi('Settings');

const AvailableLanguageSchema = z.object({
  code: z.string().nullable().openapi({ example: 'en' }),
  label: z.string().openapi({ example: 'English' }),
}).openapi('AvailableLanguage');

const getSettings = createRoute({
  method: 'get',
  path: '/settings',
  tags: ['Settings'],
  summary: 'Get user settings',
  responses: {
    200: {
      content: { 'application/json': { schema: SettingsSchema } },
      description: 'User settings',
    },
  },
});

const getLanguages = createRoute({
  method: 'get',
  path: '/settings/languages',
  tags: ['Settings'],
  summary: 'List available languages',
  responses: {
    200: {
      content: { 'application/json': { schema: z.array(AvailableLanguageSchema) } },
      description: 'Available languages',
    },
  },
});

export const settingsRoutes = new OpenAPIHono()
  .openapi(getSettings, (c) => {
    return c.json({
      darkMode: false,
      pushNotifications: true,
      emailNotifications: false,
      language: null,
    });
  })
  .openapi(getLanguages, (c) => {
    return c.json([
      { code: null, label: 'Device Default' },
      { code: 'en', label: 'English' },
    ]);
  });
