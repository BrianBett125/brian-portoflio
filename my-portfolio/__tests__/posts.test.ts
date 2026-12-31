import { filterPublishedPosts, getAdjacentPosts, getAllPosts, getPostBySlug, parsePost } from "../lib/posts";
import { formatPostDate } from "../lib/format-post-date";

describe("MDX post metadata", () => {
  test("formats date-only publication dates consistently in UTC", () => {
    expect(formatPostDate("2026-06-20T00:00:00.000Z")).toBe("Jun 20, 2026");
    expect(formatPostDate("not-a-date")).toBeUndefined();
    expect(formatPostDate(undefined)).toBeUndefined();
  });

  test("points previous and next links in the right direction and handles endpoints", () => {
    const posts = ["newest", "middle", "oldest"].map((slug) => parsePost(`${slug}.mdx`, `---\ntitle: ${slug}\n---\nContent.`));

    expect(getAdjacentPosts(posts, "newest")).toEqual({ previous: posts[1], next: undefined });
    expect(getAdjacentPosts(posts, "middle")).toEqual({ previous: posts[2], next: posts[0] });
    expect(getAdjacentPosts(posts, "oldest")).toEqual({ previous: undefined, next: posts[1] });
    expect(getAdjacentPosts(posts, "missing")).toEqual({});
  });

  test("parses tags, draft, canonical URL, headings, and reading time", () => {
    const post = parsePost("sample.mdx", `---
title: Sample post
date: 2026-05-01
tags: [TypeScript, Backend]
draft: true
canonicalUrl: https://example.com/original
---

## A useful heading

${"word ".repeat(450)}

### Details
`);

    expect(post).toMatchObject({
      slug: "sample",
      title: "Sample post",
      tags: ["TypeScript", "Backend"],
      draft: true,
      canonicalUrl: "https://example.com/original",
      readingTime: 3,
      toc: [
        { depth: 2, title: "A useful heading", id: "a-useful-heading" },
        { depth: 3, title: "Details", id: "details" },
      ],
    });
  });

  test("hides drafts only in production", () => {
    const draft = parsePost("draft.mdx", "---\ntitle: Draft\ndraft: true\n---\nText");
    const published = parsePost("published.mdx", "---\ntitle: Published\n---\nText");
    expect(filterPublishedPosts([draft, published], "production").map((post) => post.title)).toEqual(["Published"]);
    expect(filterPublishedPosts([draft, published], "development")).toHaveLength(2);
  });

  test("does not expose the removed Hello World post", async () => {
    const posts = await getAllPosts();

    expect(posts.map((post) => post.slug)).not.toContain("hello-world");
    await expect(getPostBySlug("hello-world")).resolves.toBeUndefined();
  });

  test("keeps every published article's verified title, date, summary, and tags in newest-first order", async () => {
    const posts = await getAllPosts();

    expect(posts.map((post) => ({ slug: post.slug, title: post.title, date: formatPostDate(post.date), description: post.description, tags: post.tags }))).toEqual([
      {
        slug: "ai-will-not-kill-work-it-will-expose-weak-work",
        title: "AI Will Not Kill Work. It Will Expose Weak Work.",
        date: "Jun 20, 2026",
        description: "AI is not merely a productivity tool. It is a pressure test for how clearly people think, how well systems are designed, and how much value a worker can create beyond routine execution.",
        tags: ["AI", "Work", "Engineering"],
      },
      {
        slug: "the-ai-native-engineer-is-a-systems-thinker",
        title: "The AI-Native Engineer Is A Systems Thinker",
        date: "Jun 12, 2026",
        description: "AI changes the speed of implementation, but it does not remove the need for architecture, constraints, observability, and disciplined ownership.",
        tags: ["AI", "Systems", "Backend"],
      },
      {
        slug: "building-livelihood-when-routine-work-is-automated",
        title: "Building Livelihood When Routine Work Is Automated",
        date: "Jun 2, 2026",
        description: "The safest career strategy in the AI era is not panic or denial. It is becoming the kind of person who can own problems, design systems, and create value that automation alone cannot guarantee.",
        tags: ["AI", "Livelihood", "Careers"],
      },
    ]);
  });
});
