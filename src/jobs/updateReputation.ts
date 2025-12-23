import { Queue } from 'bull';
import { env } from '../config/env.ts';
import { db } from '../db/init.ts';
import { users, posts, votes } from '../db/schema';
import { eq } from 'drizzle-orm';

const reputationQueue = new Queue('reputation', env.REDIS_URL);

reputationQueue.process(async (job) => {
  const { userId } = job.data;
  
  const userPosts = await db.select().from(posts).where(eq(posts.author, userId));
  const userVotes = await db.select().from(votes).where(eq(votes.voter, userId));
  
  const reputation = userPosts.length * 10 + userVotes.length;
  
  await db.update(users).set({ reputation }).where(eq(users.address, userId));
  
  return { userId, reputation };
});

export const scheduleReputationUpdate = async (userId: string) => {
  await reputationQueue.add(
    { userId },
    { repeat: { every: 3600000 } } // Every hour
  );
};
