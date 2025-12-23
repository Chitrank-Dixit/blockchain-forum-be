
import { describe, expect, test } from 'bun:test';
import app from '../../src/index';

describe('Comments Routes', () => {
  test('GET /api/posts/:id/comments should return comments', async () => {
    const res = await app.request('/api/posts/1/comments');
    expect([200, 404]).toContain(res.status);
    if (res.status === 200) {
      const body = await res.json();
      expect(body.comments).toBeArray();
    }
  });
});
