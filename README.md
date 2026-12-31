# Brian Bett Kipkoech — Portfolio

Software-engineering portfolio for **Brian Bett Kipkoech**, built with **Next.js 15 App Router**, **React 19**, **TypeScript**, **Tailwind CSS 4**, **CSS Modules**, **Framer Motion**, and **MDX**.

The application lives in [`my-portfolio/`](my-portfolio/README.md).

## Features

- Dark-first design system with semantic CSS tokens, Geist Sans / Geist Mono, and a persistent light/dark theme toggle
- Interactive generic request-flow simulation (`Client → API → Authentication → Database → Background job → Response`)
- Selected work and six-project archive with technology filtering, case-study pages, and prev/next navigation
- Experience timeline, education and certification credentials, categorized toolbox with project evidence links, and integration cards
- MDX writing archive with tags, UTC dates, reading time, reading progress indicator, sticky table of contents, RSS feed, and prev/next navigation
- Server-fetched GitHub activity widget showing public repositories from the GitHub API (with graceful fallback)
- Read-only interactive quick terminal (`help`, `about`, `projects`, `stack`, `contact`, `clear`)
- Validated contact form with Resend delivery, `mailto:` fallback, and optional Upstash Redis REST distributed rate limiting
- Lazy-loaded `Cmd/Ctrl+K` command palette
- SEO metadata, canonical URLs, dynamic Open Graph images, sitemap, robots.txt, and JSON-LD
- Private NextAuth-gated `/analytics` route (shows an explicit empty state when no analytics source is connected)

## Local development

Requires Node.js 22 and npm 10.8+.

```bash
cd my-portfolio
npm ci
cp .env.example .env.local
npm run dev
```

Open <http://localhost:3000>. See [`my-portfolio/README.md`](my-portfolio/README.md) for environment variables, Docker setup, screenshot capture, and content layout.

## Checks

```bash
cd my-portfolio
npm run lint
npm run typecheck
npm test -- --runInBand
npm run build
```

## Documentation

- [`docs/REDESIGN_AUDIT.md`](docs/REDESIGN_AUDIT.md) — baseline repository audit
- [`docs/CONTENT_REVIEW.md`](docs/CONTENT_REVIEW.md) — content provenance and verification notes
- [`docs/REDESIGN_PROGRESS.md`](docs/REDESIGN_PROGRESS.md) — phase-by-phase progress record
- [`docs/FINAL_QA_REPORT.md`](docs/FINAL_QA_REPORT.md) — launch-readiness QA report

## Deployment

Configured for Vercel with root directory set to `my-portfolio`, and also ships a standalone Docker image (`my-portfolio/Dockerfile`).

## License

Portfolio content and project work are owned by Brian Bett Kipkoech. Contact Brian before reusing them.
