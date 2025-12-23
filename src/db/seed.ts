import { db } from './init.ts';
import { users, posts, comments, votes } from './schema.ts';

async function main() {
  await db.insert(users).values([
    {
      address: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8',
      reputation: 10,
      postsCreated: 1,
      commentsCreated: 1,
    },
  ]);

  await db.insert(posts).values([
    {
      author: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8',
      title: 'First post',
      content: 'This is the first post on the forum',
      ipfsHash: 'QmXoWpTT3vV1m5s9eA4c4e1a7b9c1d3f5g7h9i1j3k5l',
    },
  ]);

  await db.insert(comments).values([
    {
      postId: 1,
      author: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8',
      content: 'This is the first comment on the first post',
    },
  ]);

  await db.insert(votes).values([
    {
      postId: 1,
      voter: '0x70997970C51812dc3A010C7d01b50e0d17dc79C8',
      direction: 1,
    },
  ]);
}

main();
