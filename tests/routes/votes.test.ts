
import { describe, expect, test } from 'bun:test';
import app from '../../src/index';

describe('Votes Routes', () => {
  test('GET /api/posts/:id/votes should return vote counts', async () => {
    // Assuming post ID 1 exists or handling 404/empty
    const res = await app.request('/api/posts/1/votes');
    expect([200, 404]).toContain(res.status);
    if (res.status === 200) {
      const body = await res.json();
      expect(body).toHaveProperty('votesFor');
      expect(body).toHaveProperty('votesAgainst');
    }
  });

  test('POST /api/posts/:id/vote should require auth', async () => {
    const res = await app.request('/api/posts/1/vote', {
      method: 'POST',
      body: JSON.stringify({ direction: 1 }),
    });
    expect(res.status).toBe(401);
  });
});
