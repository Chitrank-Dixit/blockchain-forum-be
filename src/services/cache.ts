import { createClient } from 'redis';
import { env } from '../config/env.ts';
import { Post } from '../types';

let redisClient;

export const getRedis = () => {
  if (!redisClient) {
    redisClient = createClient({ url: env.REDIS_URL });
    redisClient.on('error', (err) => console.log('Redis Client Error', err));
    redisClient.connect();
  }
  return redisClient;
};

export const getCachedPost = async (postId: number): Promise<Post | null> => {
  const redis = getRedis();
  const cached = await redis.get(`post:${postId}`);
  
  if (cached) {
    return JSON.parse(cached);
  }
  
  return null;
};

export const cachePost = async (post: Post): Promise<void> => {
  const redis = getRedis();
  
  // Cache for 5 minutes
  await redis.setEx(
    `post:${post.id}`,
    300,
    JSON.stringify(post)
  );
};

export const updateVoteCache = async (
  postId: number,
  votesFor: number,
  votesAgainst: number
): Promise<void> => {
  const redis = getRedis();
  
  // Publish to WebSocket subscribers
  await redis.publish(
    `post:${postId}:votes`,
    JSON.stringify({ votesFor, votesAgainst })
  );
};
