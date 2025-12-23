import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.coerce.number().default(5000),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),
  PINATA_API_KEY: z.string(),
  PINATA_API_SECRET: z.string(),
  PRIVATE_KEY: z.string(),
  CONTRACT_ADDRESS: z.string(),
  NETWORK_ID: z.string(),
});

export const env = envSchema.parse(process.env);
