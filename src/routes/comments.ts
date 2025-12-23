import { Hono } from 'hono';
import { getComments, createComment, updateComment, deleteComment } from '../handlers/commentHandler.ts';
import { auth } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { CreateCommentSchema } from '../utils/validators';

const router = new Hono();

router.get('/posts/:id/comments', getComments);
router.post('/posts/:id/comments', auth, validate(CreateCommentSchema), createComment);
router.put('/comments/:id', auth, updateComment);
router.delete('/comments/:id', auth, deleteComment);

export default router;
