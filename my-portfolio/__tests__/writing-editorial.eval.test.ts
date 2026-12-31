import { getAdjacentPosts, getAllPosts, getPostsByTag } from "../lib/posts";

describe("writing editorial evaluation", () => {
  test("keeps every published essay discoverable with useful metadata and a contents outline", async () => {
    const posts = await getAllPosts();

    expect(posts).toHaveLength(3);
    expect(posts.every((post) => post.title.length > 12 && post.description.length > 50 && post.date && post.tags.length > 0)).toBe(true);
    expect(posts.every((post) => post.toc.length > 0 && post.toc.every((entry) => entry.id.length > 0 && (entry.depth === 2 || entry.depth === 3)))).toBe(true);
    expect(new Set(posts.map((post) => post.slug)).size).toBe(posts.length);
  });

  test("keeps tag archive membership aligned with each article's recorded tags", async () => {
    const posts = await getAllPosts();
    const tags = [...new Set(posts.flatMap((post) => post.tags))];

    for (const tag of tags) {
      const taggedPosts = await getPostsByTag(tag);
      expect(taggedPosts.map((post) => post.slug)).toEqual(posts.filter((post) => post.tags.includes(tag)).map((post) => post.slug));
    }
  });

  test("maintains chronological previous and next reading paths", async () => {
    const posts = await getAllPosts();
    const newest = getAdjacentPosts(posts, posts[0].slug);
    const oldest = getAdjacentPosts(posts, posts.at(-1)!.slug);

    expect(newest.previous?.slug).toBe(posts[1].slug);
    expect(newest.next).toBeUndefined();
    expect(oldest.previous).toBeUndefined();
    expect(oldest.next?.slug).toBe(posts.at(-2)?.slug);
  });
});
