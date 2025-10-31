import { test, expect } from './fixtures.js';

test.describe('Top Stories API', () => {
  test('returns a non-empty list of integer IDs under 2s', async ({ hn }) => {
    const start = Date.now();
    const ids = await hn.getTopStoriesIds();
    const elapsed = Date.now() - start;

    expect(Array.isArray(ids)).toBeTruthy();
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) {
      expect(Number.isInteger(id)).toBeTruthy();
    }
    expect(elapsed).toBeLessThan(2000);
  });
});
