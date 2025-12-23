import { Hono } from 'hono';
import { APIError } from '../utils/errors.ts';

export const errorHandler = (app: Hono) => {
  app.onError((err, c) => {
    if (err instanceof APIError) {
      return c.json(
        { error: { message: err.message, code: err.code } },
        err.statusCode
      );
    }
    
    // Unknown error
    return c.json(
      { error: { message: 'Internal server error' } },
      500
    );
  });
};
