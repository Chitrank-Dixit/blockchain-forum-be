import { z } from 'zod';
import { Context, Next } from 'hono';

export const validate = (schema: z.ZodSchema) => {
  return async (c: Context, next: Next) => {
    const body = await c.req.json();
    const result = schema.safeParse(body);

    if (!result.success) {
      return c.json({ error: result.error }, 400);
    }

    c.set('validatedBody', result.data);
    await next();
  };
};
