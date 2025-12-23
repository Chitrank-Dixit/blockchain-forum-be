import { Context } from 'hono';
import { db } from '../db/init.ts';
import { posts, comments } from '../db/schema';
import { eq } from 'drizzle-orm';
import { getCachedPost, cachePost } from '../services/cache.ts';
import { NotFoundError } from '../utils/errors';

export const getPosts = async (c: Context) => {
  const allPosts = await db.select().from(posts);
  return c.json({ posts: allPosts, total: allPosts.length, page: 1 });
};

export const createPost = async (c: Context) => {
  const { title, content, ipfsHash } = c.get('validatedBody');
  const author = c.get('address');

  const newPost = await db.insert(posts).values({
    title,
    content,
    ipfsHash,
    author,
  }).returning();

  return c.json(newPost[0]);
};

export const getPost = async (c: Context) => {
  const postId = c.req.param('id');
  
  const cachedPost = await getCachedPost(Number(postId));
  if (cachedPost) {
    return c.json({ post: cachedPost, comments: [] });
  }

  const post = await db.select().from(posts).where(eq(posts.id, Number(postId)));

  if (!post[0]) {
    throw new NotFoundError('Post');
  }

  const postComments = await db.select().from(comments).where(eq(comments.postId, Number(postId)));
  
  await cachePost(post[0]);

  return c.json({ post: post[0], comments: postComments });
};

export const updatePost = async (c: Context) => {
  const postId = c.req.param('id');
  const { title, content } = await c.req.json();

  const updatedPost = await db.update(posts).set({ title, content }).where(eq(posts.id, Number(postId))).returning();

  return c.json(updatedPost[0]);
};

export const deletePost = async (c: Context) => {
  const postId = c.req.param('id');
  await db.delete(posts).where(eq(posts.id, Number(postId)));
  return c.json({ success: true });
};
