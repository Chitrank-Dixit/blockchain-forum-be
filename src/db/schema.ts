import { pgTable, varchar, integer, timestamp, index, serial, text, foreignKey, unique, smallint } from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const users = pgTable('users', {
  address: varchar('address', { length: 42 }).primaryKey(), // 0x...
  reputation: integer('reputation').default(0),
  postsCreated: integer('posts_created').default(0),
  commentsCreated: integer('comments_created').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
  reputationIdx: index('idx_users_reputation').on(table.reputation),
}));

export const posts = pgTable('posts', {
  id: serial('id').primaryKey(),
  author: varchar('author', { length: 42 }).notNull(),
  title: varchar('title', { length: 200 }).notNull(),
  content: text('content').notNull(),
  ipfsHash: varchar('ipfs_hash', { length: 64 }).notNull(),
  votesFor: integer('votes_for').default(0),
  votesAgainst: integer('votes_against').default(0),
  status: varchar('status', { length: 20 })
    .default('pending')
    .notNull(), // pending, approved, rejected
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
  authorIdx: index('idx_posts_author').on(table.author),
  statusIdx: index('idx_posts_status').on(table.status),
  createdAtIdx: index('idx_posts_created_at').on(table.createdAt),
  ftsIdx: index('idx_posts_fts')
    .on(sql`to_tsvector('english', ${table.title} || ' ' || ${table.content})`),
}));

export const comments = pgTable('comments', {
  id: serial('id').primaryKey(),
  postId: integer('post_id').notNull(),
  parentCommentId: integer('parent_comment_id'), // For nested replies
  author: varchar('author', { length: 42 }).notNull(),
  content: text('content').notNull(),
  votesFor: integer('votes_for').default(0),
  votesAgainst: integer('votes_against').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
  postIdIdx: index('idx_comments_post_id').on(table.postId),
  authorIdx: index('idx_comments_author').on(table.author),
  fk: foreignKey({
    columns: [table.postId],
    foreignColumns: [posts.id],
  }).onDelete('cascade'),
}));

export const votes = pgTable('votes', {
  id: serial('id').primaryKey(),
  postId: integer('post_id').notNull(),
  voter: varchar('voter', { length: 42 }).notNull(),
  direction: smallint('direction').notNull(), // 1 or -1
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  postIdVoterUq: unique('uq_votes_post_voter')
    .on(table.postId, table.voter), // Prevent duplicate votes
  postIdIdx: index('idx_votes_post_id').on(table.postId),
  voterIdx: index('idx_votes_voter').on(table.voter),
  createdAtIdx: index('idx_votes_created_at').on(table.createdAt),
}));
