import { Context } from 'hono';
import { searchPosts } from '../services/search';

export const search = async (c: Context) => {
  const query = c.req.query('q');
  const results = await searchPosts(query);
  return c.json({ results });
};
