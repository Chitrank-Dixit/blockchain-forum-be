import { Hono } from 'hono';
import { search } from '../handlers/searchHandler.ts';

const router = new Hono();

router.get('/search', search);

export default router;
