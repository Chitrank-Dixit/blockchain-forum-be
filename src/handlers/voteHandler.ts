import { Context } from 'hono';
import { db } from '../db/init.ts';
import { votes, posts } from '../db/schema';
import { eq, sql } from 'drizzle-orm';
import { voteOnPost } from '../services/blockchain.ts';
import { updateVoteCache } from '../services/cache.ts';

export const getVotes = async (c: Context) => {
  const postId = c.req.param('id');
  const result = await db.select({
    votesFor: sql<number>`count(case when direction = 1 then 1 end)`,
    votesAgainst: sql<number>`count(case when direction = -1 then 1 end)`,
  }).from(votes).where(eq(votes.postId, Number(postId)));

  return c.json({ ...result[0], total: result[0].votesFor + result[0].votesAgainst });
};

export const vote = async (c: Context) => {
  const postId = c.req.param('id');
  const { direction } = c.get('validatedBody');
  const voter = c.get('address');

  const txHash = await voteOnPost(postId, direction, voter);

  await db.insert(votes).values({
    postId: Number(postId),
    voter,
    direction,
  });

  const post = await db.select().from(posts).where(eq(posts.id, Number(postId)));
  const votesFor = direction === 1 ? post[0].votesFor + 1 : post[0].votesFor;
  const votesAgainst = direction === -1 ? post[0].votesAgainst + 1 : post[0].votesAgainst;

  await db.update(posts).set({ votesFor, votesAgainst }).where(eq(posts.id, Number(postId)));

  await updateVoteCache(Number(postId), votesFor, votesAgainst);

  return c.json({ postId, voter, direction, txHash });
};

export const voteOnComment = async (c: Context) => {
  // This is a placeholder for a real implementation.
  return c.json({ success: true });
};
