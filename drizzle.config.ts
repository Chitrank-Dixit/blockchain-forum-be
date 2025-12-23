import type { Config } from 'drizzle-kit';
import { env } from './src/config/env.ts';

export default {
  schema: './src/db/schema.ts',
  out: './src/db/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    connectionString: env.DATABASE_URL,
  },
} satisfies Config;
