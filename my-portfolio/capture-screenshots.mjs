import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import sharp from "sharp";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const outputDirectory = resolve(process.env.PORTFOLIO_SCREENSHOT_DIR ?? resolve(scriptDirectory, "public/screenshots"));
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
];
const projects = [
  { slug: "polling-app", url: "https://polling-app-green.vercel.app" },
  { slug: "maarifa", url: "https://maarifa-virid.vercel.app" },
  { slug: "skillup", url: "https://skillup-zeta.vercel.app" },
  { slug: "nail-it", url: "https://nail-it-iota.vercel.app" },
  { slug: "developer-portfolio", url: "https://brian-portoflio.vercel.app" },
];

await mkdir(outputDirectory, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROME_BIN
    ? { executablePath: process.env.CHROME_BIN }
    : { channel: "chrome" }),
});
const failed = [];
const captured = [];

async function waitForStablePublicPage(page) {
  await page.locator("body").waitFor({ state: "visible", timeout: 10000 });
  await page.locator("h1").first().waitFor({ state: "visible", timeout: 10000 });
  await page.waitForLoadState("networkidle", { timeout: 12000 }).catch(() => {});

  const fontsReady = await Promise.race([
    page.evaluate(() => document.fonts.ready.then(() => true)),
    new Promise((resolveFonts) => setTimeout(() => resolveFonts(false), 10000)),
  ]);
  if (!fontsReady) throw new Error("Page fonts did not finish loading");

  await page.evaluate(async () => {
    const visibleImages = [...document.images].filter((image) => {
      const bounds = image.getBoundingClientRect();
      return bounds.width > 0 && bounds.height > 0 && bounds.bottom > 0 && bounds.top < window.innerHeight;
    });
    await Promise.race([
      Promise.all(visibleImages.map(async (image) => {
        if (!image.complete) {
          await new Promise((resolveImage) => {
            image.addEventListener("load", resolveImage, { once: true });
            image.addEventListener("error", resolveImage, { once: true });
            setTimeout(resolveImage, 7000);
          });
        }
        if (image.complete && image.naturalWidth > 0) await image.decode().catch(() => {});
      })),
      new Promise((resolveImages) => setTimeout(resolveImages, 8000)),
    ]);
  });

  const pageState = await page.evaluate(() => {
    const visible = (element) => {
      const style = getComputedStyle(element);
      const bounds = element.getBoundingClientRect();
      return style.display !== "none" && style.visibility !== "hidden" && bounds.width > 0 && bounds.height > 0;
    };
    const text = document.body.innerText;
    const heading = document.querySelector("h1")?.innerText ?? "";
    const loading = [...document.querySelectorAll('[aria-busy="true"], [role="progressbar"]')].some(visible);
    const cookieBanner = [...document.querySelectorAll('[role="dialog"], [id*="cookie" i], [class*="cookie" i]')]
      .some((element) => visible(element) && /cookie|consent/i.test(element.innerText));
    const passwordInputs = [...document.querySelectorAll('input[type="password"]')].filter(visible).length;
    return { text, heading, loading, cookieBanner, passwordInputs };
  });

  if (pageState.loading) throw new Error("A loading indicator is still visible");
  if (pageState.cookieBanner) throw new Error("A cookie banner is visible");
  if (pageState.passwordInputs > 0 && pageState.text.length < 700) {
    throw new Error("Homepage appears to be a login-only screen");
  }
  if (/application error|internal server error|404 not found|page not found|this site can.t be reached/i.test(`${pageState.heading}\n${pageState.text.slice(0, 500)}`)) {
    throw new Error("Homepage displays an error state");
  }
  if (pageState.text.trim().length < 200) throw new Error("Homepage has too little public content");
}

async function capture(project, viewport) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    colorScheme: "dark",
    serviceWorkers: "block",
  });
  const page = await context.newPage();
  try {
    const response = await page.goto(project.url, { waitUntil: "domcontentloaded", timeout: 45000 });
    if (!response?.ok()) throw new Error(`Homepage returned HTTP ${response?.status() ?? "no response"}`);
    await waitForStablePublicPage(page);

    const buffer = await page.screenshot({ type: "png", animations: "disabled" });
    const outputPath = resolve(outputDirectory, `${project.slug}-${viewport.name}.webp`);
    await sharp(buffer).webp({ quality: 86, effort: 5, smartSubsample: true }).toFile(outputPath);
    const metadata = await sharp(outputPath).metadata();
    if (metadata.width !== viewport.width || metadata.height !== viewport.height) {
      throw new Error(`Screenshot is ${metadata.width}x${metadata.height}, expected ${viewport.width}x${viewport.height}`);
    }
    captured.push(outputPath);
    console.log(`Captured ${project.slug} ${viewport.name}: ${outputPath}`);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    failed.push({ project: project.slug, viewport: viewport.name, reason });
    console.error(`Failed ${project.slug} ${viewport.name}: ${reason}`);
  } finally {
    await context.close().catch(() => {});
  }
}

function shellPanelSvg({ width, height, mobile }) {
  const padding = mobile ? 30 : 110;
  const titleSize = mobile ? 70 : 132;
  const labelY = mobile ? 116 : 176;
  const titleY = mobile ? 280 : 380;
  const subtitleY = mobile ? 396 : 490;
  const lineY = mobile ? 456 : 560;
  const tagY = mobile ? 540 : 690;
  const bigC = mobile ? 330 : 740;
  const bigCSize = mobile ? 300 : 680;
  const eyebrow = mobile
    ? `<text x="${padding}" y="${labelY}" class="eyebrow">ALX TEAM PROJECT</text><text x="${padding}" y="${labelY + 24}" class="eyebrow">SYSTEMS PROGRAMMING</text>`
    : `<text x="${padding}" y="${labelY}" class="eyebrow">ALX TEAM PROJECT · SYSTEMS PROGRAMMING</text>`;
  const titleLines = mobile
    ? `<text x="${padding}" y="${titleY}" class="title">Simple</text><text x="${padding}" y="${titleY + titleSize}" class="title">Shell</text>`
    : `<text x="${padding}" y="${titleY}" class="title">Simple Shell</text>`;
  const tags = mobile
    ? `<text x="${padding}" y="${tagY}" class="tag">C LANGUAGE</text><text x="${padding}" y="${tagY + 58}" class="tag">UNIX SYSTEMS</text><text x="${padding}" y="${tagY + 116}" class="tag">COMMAND EXECUTION</text>`
    : `<text x="${padding}" y="${tagY}" class="tag">C LANGUAGE</text><text x="${padding + 250}" y="${tagY}" class="tag">UNIX SYSTEMS</text><text x="${padding + 510}" y="${tagY}" class="tag">COMMAND EXECUTION</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs><linearGradient id="glow" x1="0" x2="1" y1="1" y2="0"><stop stop-color="#172c46"/><stop offset="1" stop-color="#0b1421"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="#07101b"/><rect x="${mobile ? 14 : 48}" y="${mobile ? 14 : 48}" width="${width - (mobile ? 28 : 96)}" height="${height - (mobile ? 28 : 96)}" rx="${mobile ? 24 : 34}" fill="url(#glow)" stroke="#263c57" stroke-width="2"/>
    <circle cx="${width - padding}" cy="${mobile ? 650 : 500}" r="${mobile ? 120 : 260}" fill="none" stroke="#315b84" stroke-width="2" opacity=".45"/>
    ${eyebrow}
    ${titleLines}
    <text x="${padding}" y="${subtitleY}" class="subtitle">A UNIX shell written in C.</text>
    <text x="${padding}" y="${subtitleY + 48}" class="copy">Command execution and built-in commands.</text>
    <path d="M${padding} ${lineY}H${width - padding}" stroke="#315b84" stroke-width="2" opacity=".7"/>
    ${tags}
    <text x="${width - padding}" y="${height - 90}" text-anchor="end" class="mark" font-size="${bigCSize}">C</text>
    <style>.eyebrow{fill:#84b9f2;font:700 16px Arial,sans-serif;letter-spacing:3px}.title{fill:#f4f7fb;font:700 ${titleSize}px Arial,sans-serif;letter-spacing:-5px}.subtitle{fill:#d8e4f1;font:600 ${mobile ? 25 : 32}px Arial,sans-serif}.copy{fill:#aebed0;font:400 ${mobile ? 17 : 21}px Arial,sans-serif}.tag{fill:#91bfee;font:700 ${mobile ? 12 : 15}px Arial,sans-serif;letter-spacing:1.2px}.mark{fill:#416d9d;opacity:.12;font-family:Arial,sans-serif;font-weight:700}</style>
  </svg>`;
}

async function createTypographicShellPanel(viewport) {
  const svg = shellPanelSvg({
    width: viewport.width,
    height: viewport.height,
    mobile: viewport.name === "mobile",
  });
  const outputPath = resolve(outputDirectory, `simple-shell-${viewport.name}.webp`);
  await sharp(Buffer.from(svg)).webp({ quality: 88, effort: 5 }).toFile(outputPath);
  captured.push(outputPath);
  console.log(`Created Simple Shell typographic panel ${viewport.name}: ${outputPath}`);
}

try {
  for (const project of projects) {
    for (const viewport of viewports) await capture(project, viewport);
  }
  for (const viewport of viewports) await createTypographicShellPanel(viewport);
} finally {
  await browser.close();
}

if (failed.length > 0) {
  console.error(`\n${captured.length} images captured; ${failed.length} failed:`);
  for (const item of failed) console.error(`- ${item.project} ${item.viewport}: ${item.reason}`);
  process.exitCode = 1;
} else {
  console.log(`\n${captured.length} images ready in ${outputDirectory}`);
}
