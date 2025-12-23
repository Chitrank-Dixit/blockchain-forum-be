import { Queue } from 'bull';
import { env } from '../config/env.ts';

const syncVotesQueue = new Queue('sync-votes', env.REDIS_URL);

syncVotesQueue.process(async (job) => {
  // This is a placeholder for a real implementation.
  console.log('Syncing votes...');
  return { status: 'ok' };
});

export const scheduleSyncVotes = async () => {
  await syncVotesQueue.add({}, { repeat: { every: 60000 } });
};
