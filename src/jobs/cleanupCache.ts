import { Queue } from 'bull';
import { env } from '../config/env.ts';

const cleanupCacheQueue = new Queue('cleanup-cache', env.REDIS_URL);

cleanupCacheQueue.process(async (job) => {
  // This is a placeholder for a real implementation.
  console.log('Cleaning up cache...');
  return { status: 'ok' };
});

export const scheduleCleanupCache = async () => {
  await cleanupCacheQueue.add({}, { repeat: { every: 3600000 } });
};
