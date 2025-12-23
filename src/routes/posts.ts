import { Hono } from 'hono';
import { getPosts, createPost, getPost, updatePost, deletePost } from '../handlers/postHandler.ts';
import { auth } from '../middleware/auth';
import { validate } from '../middleware/validation';
import { CreatePostSchema } from '../utils/validators';

const router = new Hono();

router.get('/posts', getPosts);
router.post('/posts', auth, validate(CreatePostSchema), createPost);
router.get('/posts/:id', getPost);
router.put('/posts/:id', auth, updatePost);
router.delete('/posts/:id', auth, deletePost);

export default router;
