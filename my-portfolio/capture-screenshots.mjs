import { accessSync, constants, mkdirSync } from "node:fs";
import { spawn } from "node:child_process";
import { resolve } from "node:path";

const browserCandidates = [
  process.env.CHROME_BIN,
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter((candidate) => typeof candidate === "string" && candidate.length > 0);

const browser = browserCandidates.find((candidate) => {
  try {
    accessSync(candidate, constants.X_OK);
    return true;
  } catch {
    return false;
  }
});

if (!browser) {
  throw new Error("Chrome or Chromium was not found. Set CHROME_BIN to its executable path.");
}

const baseUrl = process.env.PORTFOLIO_SCREENSHOT_URL ?? "http://localhost:3000";
const outputDirectory = resolve(process.env.PORTFOLIO_SCREENSHOT_DIR ?? "/tmp/portfolio-shots");
mkdirSync(outputDirectory, { recursive: true });

const captures = [
  { name: "portfolio-desktop.png", width: 1440, height: 1100, url: baseUrl },
  { name: "portfolio-mobile.png", width: 390, height: 950, url: baseUrl },
];

async function getSelectedProjectLiveApps() {
  try {
    const response = await fetch(baseUrl);
    if (!response.ok) throw new Error(`Home page returned ${response.status}`);
    const home = await response.text();
    const slugs = [...new Set([...home.matchAll(/data-project-slug="([a-z0-9-]+)"/g)].map((match) => match[1]))];
    const liveApps = [];

    for (const slug of slugs) {
      const projectResponse = await fetch(new URL(`/projects/${slug}`, baseUrl));
      if (!projectResponse.ok) {
        console.warn(`Skipped ${slug}: case study returned ${projectResponse.status}`);
        continue;
      }
      const page = await projectResponse.text();
      const liveAnchor = [...page.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)]
        .find(([, , label]) => label.replace(/<[^>]+>/g, " ").includes("Live app"));
      const liveLink = liveAnchor?.[1];
      if (liveLink) liveApps.push({ slug, url: liveLink });
    }

    return liveApps;
  } catch (error) {
    console.warn(`Skipped project captures: ${error instanceof Error ? error.message : String(error)}`);
    return [];
  }
}

for (const project of await getSelectedProjectLiveApps()) {
  captures.push({ name: `project-${project.slug}.png`, width: 1280, height: 900, url: project.url });
}

for (const capture of captures) {
  const screenshotPath = resolve(outputDirectory, capture.name);
  await new Promise((resolveCapture, rejectCapture) => {
    const child = spawn(
      browser,
      [
        "--headless=new",
        ...(process.env.PORTFOLIO_SCREENSHOT_THEME === "light" ? [] : ["--force-dark-mode"]),
        "--disable-gpu",
        "--no-sandbox",
        "--disable-dev-shm-usage",
        "--hide-scrollbars",
        "--force-device-scale-factor=1",
        `--window-size=${capture.width},${capture.height}`,
        "--virtual-time-budget=5000",
        `--screenshot=${screenshotPath}`,
        capture.url,
      ],
      { stdio: "ignore" },
    );

    child.once("error", rejectCapture);
    child.once("close", (code) => {
      if (code === 0) {
        console.log(`Captured ${screenshotPath}`);
        resolveCapture();
      } else {
        console.warn(`Capture failed for ${capture.name}: Chrome exited with status ${code}`);
        resolveCapture();
      }
    });
  });
}
