import { test, expect } from './fixtures.js';

test.describe('Items API', () => {
  test('current top story has correct fields and type=story', async ({ hn }) => {
    const ids = await hn.getTopStoriesIds();
    const topId = ids[0];
    const item = await hn.getItem(topId);

    expect(item).toBeTruthy();
    expect(item.id).toBe(topId);
    expect(item.type).toBe('story');

    for (const field of ['id', 'by', 'time', 'title', 'type']) {
      expect(Object.prototype.hasOwnProperty.call(item, field)).toBeTruthy();
    }
  });
});
