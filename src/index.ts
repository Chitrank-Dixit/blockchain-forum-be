import { Hono } from 'hono';
import { env } from './config/env.ts';
import { corsMiddleware } from './middleware/cors.ts';
import { requestLogger, logger } from './middleware/logger.ts';
import { errorHandler } from './middleware/errorHandler.ts';
import { rateLimit } from './middleware/rateLimit.ts';

import posts from './routes/posts.ts';
import comments from './routes/comments.ts';
import votes from './routes/votes.ts';
import users from './routes/users.ts';
import search from './routes/search.ts';
import health from './routes/health.ts';
import ws from './websocket/server.ts';

const app = new Hono();

// Middleware
app.use('*', corsMiddleware);
requestLogger(app);
app.use('/api/*', rateLimit());

// Error handler
errorHandler(app);

// Routes
app.route('/api', posts);
app.route('/api', comments);
app.route('/api', votes);
app.route('/api', users);
app.route('/api', search);
app.route('/api', health);
app.route('/', ws)

console.log(`Server is running on port ${env.PORT}`);

export default {
  port: env.PORT,
  fetch: app.fetch,
};
