import { Hono } from 'hono';
import { upgradeWebSocket } from 'hono/bun';
import { handleConnection } from './handlers';

const app = new Hono();

app.get(
  '/ws',
  upgradeWebSocket((c) => {
    return {
      onOpen: (ws) => handleConnection(ws),
    };
  })
);

export default app;
