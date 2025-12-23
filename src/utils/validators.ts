import { z } from 'zod';

export const CreatePostSchema = z.object({
  title: z.string()
    .min(5)
    .max(200),
  content: z.string()
    .min(10)
    .max(5000),
  ipfsHash: z.string()
    .regex(/^Qm[a-zA-Z0-9]{44}$/, 'Invalid IPFS hash'),
});

export const VoteSchema = z.object({
  direction: z.enum(['1', '-1']).transform(Number),
});

export const CreateCommentSchema = z.object({
  content: z.string().min(1).max(5000),
  parentCommentId: z.number().optional(),
});
