import { dynamicParams, generateStaticParams } from "../app/blog/[slug]/page";

describe("blog routes", () => {
  test("only allows routes generated from the current post content", async () => {
    const params = await generateStaticParams();
    const slugs = params.map(({ slug }) => slug);

    expect(dynamicParams).toBe(false);
    expect(slugs).not.toContain("hello-world");
    expect(slugs).toEqual([
      "ai-will-not-kill-work-it-will-expose-weak-work",
      "the-ai-native-engineer-is-a-systems-thinker",
      "building-livelihood-when-routine-work-is-automated",
    ]);
  });
});
