import { Hono } from 'hono';
import { getUser, getUserReputation, followUser } from '../handlers/userHandler.ts';
import { auth } from '../middleware/auth';

const router = new Hono();

router.get('/users/:address', getUser);
router.get('/users/:address/reputation', getUserReputation);
router.post('/users/:address/follow', auth, followUser);

export default router;
