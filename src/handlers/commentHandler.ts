import { Context } from 'hono';
import { db } from '../db/init.ts';
import { comments } from '../db/schema';
import { eq } from 'drizzle-orm';
import { CreateCommentSchema } from '../utils/validators';

export const getComments = async (c: Context) => {
  const postId = c.req.param('id');
  const allComments = await db.select().from(comments).where(eq(comments.postId, Number(postId)));
  return c.json({ comments: allComments, total: allComments.length });
};

export const createComment = async (c: Context) => {
  const postId = c.req.param('id');
  const address = c.get('address');
  const { content, parentCommentId } = c.get('validatedBody');

  const newComment = await db.insert(comments).values({
    postId: Number(postId),
    author: address,
    content,
    parentCommentId,
  }).returning();

  return c.json(newComment[0]);
};

export const updateComment = async (c: Context) => {
  const commentId = c.req.param('id');
  const address = c.get('address');
  const { content } = await c.req.json();

  const updatedComment = await db.update(comments).set({ content }).where(eq(comments.id, Number(commentId))).returning();

  return c.json(updatedComment[0]);
};

export const deleteComment = async (c: Context) => {
  const commentId = c.req.param('id');
  await db.delete(comments).where(eq(comments.id, Number(commentId)));
  return c.json({ success: true });
};
