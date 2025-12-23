import { Hono } from 'hono';
import { getVotes, vote, voteOnComment } from '../handlers/voteHandler.ts';
import { auth } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { VoteSchema } from '../utils/validators';

const router = new Hono();

router.get('/posts/:id/votes', getVotes);
router.post('/posts/:id/vote', auth, validate(VoteSchema), vote);
router.post('/posts/:id/comments/:commentId/vote', auth, validate(VoteSchema), voteOnComment);

export default router;
