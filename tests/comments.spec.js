import { test, expect } from './fixtures.js';

test.describe('Comments flow', () => {
  test('first comment of the top story (if exists) is type=comment and references the story', async ({ hn }) => {
    const ids = await hn.getTopStoriesIds();
    const topId = ids[0];
    const story = await hn.getItem(topId);

    expect(story?.type).toBe('story');

    const kids = story.kids;
    test.skip(!kids || kids.length === 0, 'Top story has no comments (kids) to validate');

    const firstCommentId = kids[0];
    const comment = await hn.getItem(firstCommentId);

    expect(comment?.type).toBe('comment');
    expect(comment?.parent).toBe(topId);
  });
});
