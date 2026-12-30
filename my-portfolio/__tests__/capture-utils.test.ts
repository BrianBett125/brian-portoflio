const { extractLiveAppLinks, getChromeScreenshotArgs } = require("../capture-utils.cjs");

describe("screenshot capture helpers", () => {
  test("extracts the live app URL from the same anchor as its label", () => {
    const html = [
      '<a href="https://source.example">Source</a>',
      '<a href="https://app.example/path?a=1&amp;b=2"><span>Live app</span></a>',
    ].join("");

    expect(extractLiveAppLinks(html)).toEqual(["https://app.example/path?a=1&b=2"]);
  });

  test("does not pair a source URL with a later live app label", () => {
    const html = '<a href="https://source.example">Source</a><a>Live app</a>';

    expect(extractLiveAppLinks(html)).toEqual([]);
  });

  test("captures the browser's actual color scheme without forcing a theme", () => {
    const args = getChromeScreenshotArgs(
      { width: 1280, height: 900, url: "https://app.example" },
      "/tmp/project.png",
    );

    expect(args).toContain("https://app.example");
    expect(args.some((arg: string) => arg.includes("force-dark-mode"))).toBe(false);
    expect(args.some((arg: string) => arg.includes("force-light-mode"))).toBe(false);
  });
});
