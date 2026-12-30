import sitemap from "../app/sitemap";

describe("sitemap", () => {
  test("keeps published articles and excludes the removed Hello World post", async () => {
    const routes = await sitemap();
    const urls = routes.map((route) => route.url);

    expect(urls.some((url) => url.endsWith("/blog/hello-world"))).toBe(false);
    expect(urls.some((url) => url.endsWith("/blog/ai-will-not-kill-work-it-will-expose-weak-work"))).toBe(true);
  });
});
