function extractLiveAppLinks(html) {
  const links = [];
  const anchorPattern = /<a\b([^>]*)>([\s\S]*?)<\/a\s*>/gi;

  for (const [, attributes, content] of html.matchAll(anchorPattern)) {
    const label = content.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    if (!label.includes("Live app")) continue;

    const href = attributes.match(/\bhref\s*=\s*(["'])(.*?)\1/i)?.[2];
    if (href) links.push(href.replace(/&amp;/g, "&"));
  }

  return links;
}

function getChromeScreenshotArgs(capture, screenshotPath) {
  return [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--disable-dev-shm-usage",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    `--window-size=${capture.width},${capture.height}`,
    "--virtual-time-budget=5000",
    `--screenshot=${screenshotPath}`,
    capture.url,
  ];
}

module.exports = { extractLiveAppLinks, getChromeScreenshotArgs };
