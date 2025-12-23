import { db } from '../db/init.ts';
import { posts } from '../db/schema';
import { sql } from 'drizzle-orm';
import { Post } from '../types';

export const searchPosts = async (query: string): Promise<Post[]> => {
  const results = await db
    .select()
    .from(posts)
    .where(
      sql`to_tsvector('english', ${posts.title} || ' ' || ${posts.content}) 
          @@ plainto_tsquery('english', ${query})`
    )
    .orderBy(
      sql`ts_rank(
        to_tsvector('english', ${posts.title} || ' ' || ${posts.content}),
        plainto_tsquery('english', ${query})
      ) DESC`
    )
    .limit(20);
  
  return results;
};
