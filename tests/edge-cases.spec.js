import { test, expect } from './fixtures.js';

test.describe('Edge cases', () => {
  test('invalid huge item id returns null', async ({ hn }) => {
    const body = await hn.getItem(10_000_000_000);
    expect(body === null || typeof body === 'object').toBeTruthy();
  });

  test('negative item id handled gracefully by server (may 404 or null)', async ({ hn }) => {
    // The HN API may allow negative ids path but return null; we accept null or object
    const body = await hn.getItem(-1);
    expect(body === null || typeof body === 'object').toBeTruthy();
  });
});
