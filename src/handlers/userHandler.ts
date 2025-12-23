import { Context } from 'hono';
import { db } from '../db/init.ts';
import { users } from '../db/schema';
import { eq } from 'drizzle-orm';
import { NotFoundError } from '../utils/errors';

export const getUser = async (c: Context) => {
  const address = c.req.param('address');
  const user = await db.select().from(users).where(eq(users.address, address));

  if (!user[0]) {
    throw new NotFoundError('User');
  }

  return c.json(user[0]);
};

export const getUserReputation = async (c: Context) => {
  const address = c.req.param('address');
  const user = await db.select().from(users).where(eq(users.address, address));

  if (!user[0]) {
    throw new NotFoundError('User');
  }

  // A real implementation would have a more complex ranking system
  return c.json({ address, reputation: user[0].reputation, rank: 1 });
};

export const followUser = async (c: Context) => {
  // This is a placeholder for a real implementation.
  return c.json({ success: true });
};
