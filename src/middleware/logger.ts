import winston from 'winston';
import { Hono } from 'hono';

export const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
});

export const requestLogger = (app: Hono) => {
  app.use('*', async (c, next) => {
    const start = Date.now();
    
    await next();
    
    const duration = Date.now() - start;
    
    logger.info({
      method: c.req.method,
      path: c.req.path,
      status: c.res.status,
      duration,
    });
  });
};
