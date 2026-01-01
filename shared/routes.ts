import { z } from 'zod';
import { insertTestDataSchema, testData } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  test: {
    list: {
      method: 'GET' as const,
      path: '/api/test',
      responses: {
        200: z.array(z.custom<typeof testData.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/test',
      input: insertTestDataSchema,
      responses: {
        201: z.custom<typeof testData.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    health: {
      method: 'GET' as const,
      path: '/api/health',
      responses: {
        200: z.object({ status: z.string() }),
      },
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
