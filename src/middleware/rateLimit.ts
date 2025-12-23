import { Context, Next } from 'hono';
import { getRedis } from '../services/cache.ts';

export const rateLimit = (limit: number = 100, window: number = 60) => {
  return async (c: Context, next: Next) => {
    const redis = getRedis();
    const key = `ratelimit:${c.req.header('X-Forwarded-For')}`;
    
    const current = await redis.incr(key);
    
    if (current === 1) {
      await redis.expire(key, window);
    }
    
    if (current > limit) {
      return c.json({ error: 'Too many requests' }, 429);
    }
    
    await next();
  };
};
