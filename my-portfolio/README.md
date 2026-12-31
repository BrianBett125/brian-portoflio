# Brian Bett Kipkoech | Portfolio

Personal portfolio for **Brian Bett Kipkoech**, a backend-focused full-stack engineer. It presents selected work, career details, technical writing, and a direct contact path.

Built with Next.js 15 App Router, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Prisma, Jest, and MDX. The site uses a dark-only theme and presents verified engineering work, writing, and contact details.

## Preview

Capture the current home page at desktop and mobile viewport sizes with `npm run screenshots` while the production site is running locally. Set `PORTFOLIO_SCREENSHOT_DIR` to keep review captures outside the repository.

## Start locally

Requirements: Node.js 22 and npm 10.8 or newer.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Visit <http://localhost:3000>. The public portfolio works without email credentials. Until Resend is configured, the contact form offers a mailto fallback. The private analytics dashboard requires its NextAuth credentials.

### Environment variables

| Variable | Needed for | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production metadata | Public origin used for canonical URLs, sitemap, RSS, and Open Graph. Example: `https://example.com`. |
| `RESEND_API_KEY` | Direct contact delivery | Resend API key. |
| `RESEND_FROM_EMAIL` | Direct contact delivery | Verified sender, for example `Portfolio <hello@example.com>`. |
| `NEXTAUTH_URL` | Private dashboard | Public origin used for authentication callbacks. |
| `NEXTAUTH_SECRET` | Private dashboard | Long random secret used to sign sessions. |
| `DATABASE_URL` | Prisma commands | SQLite URL for the current Prisma schema, for example `file:./prisma/dev.db`. The private dashboard has no analytics data source connected and shows an empty state. |

Vercel Web Analytics is enabled on Vercel deployments and does not use analytics cookies or need an additional key. Contact requests are limited per process in memory; use a shared store or edge limiter when deploying multiple instances.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Introduction, selected work, skills, career details, and contact links |
| `/about` | Background and engineering approach |
| `/projects` | Project index and filters |
| `/projects/[slug]` | Individual project case studies |
| `/blog` | MDX posts, tags, reading time, and table of contents |
| `/blog/tags/[tag]` | Posts grouped by tag |
| `/contact` | Contact form and email fallback |
| `/now` | Current focus, learning, and note |
| `/rss.xml` | Blog feed |
| `/analytics` | Private analytics dashboard |

The site also publishes `sitemap.xml`, `robots.txt`, per-route Open Graph images, and JSON-LD metadata.

## Where content lives

- **Profile, social links, availability, experience, education, certifications, testimonials, and `/now`:** [`src/content/profile.ts`](src/content/profile.ts). Testimonials are intentionally empty until real quotes are supplied.
- **Project case studies and selected work:** [`src/content/projects.ts`](src/content/projects.ts). The home page and project routes read the same records. Keep private employer details in the matching experience entry and out of project records.
- **Blog posts:** MDX files in [`content/blog`](content/blog). Frontmatter supports `title`, `description` or `summary`, `date`, `tags`, `draft`, `thumbnail`, and `canonicalUrl`. Production builds omit drafts.
- **CV:** add `Brian-Bett-Kipkoech-CV.pdf` to [`public/cv`](public/cv). The download action stays hidden until the file exists.
- **Brand palette and theme surfaces:** CSS variables in [`app/globals.css`](app/globals.css). Component styles live beside their components and use these tokens for surfaces, borders, accents, and status colors.

## Brand and themes

The portfolio uses a dark-only palette: navy backgrounds, blue accents, one warm action color for primary actions and the signal, and semantic success, warning, and error colors. Geist Sans is used for interface text. Geist Mono is reserved for logs and code. The request trace is a typed reducer that shows normal, duplicate, and timeout outcomes without client data or live system details. It autoplays once, supports keyboard operation, and settles immediately for reduced-motion users.

Use the existing tokens instead of adding hues. Keep status text alongside color, preserve visible focus, and make interactive targets at least 44 pixels tall.

## Screenshots

`npm run screenshots` uses Playwright with local Chrome to capture the five public project homepages listed in `capture-screenshots.mjs` at 1440×900 and 390×844, with dark color preference. It waits for page fonts and visible content, reports login-only, error, loading, and cookie-banner states as failures, and saves optimized WebP files under `public/screenshots/`. The Simple Shell repository has no README screenshot, so the runner creates a typographic panel without terminal output.

```bash
npm run screenshots
```

Set `CHROME_BIN` to select a browser binary or `PORTFOLIO_SCREENSHOT_DIR` to write captures to another folder. The project content stores desktop and mobile image paths; `next/image` serves them in selected work, project cards, and case studies. Inspect captures for personal or sample data before sharing them.

## Checks

```bash
npm run lint
npm run typecheck
npm test -- --runInBand
npm run build
```

## Docker

Build and run the standalone production image:

```bash
docker build -t brian-portfolio .
docker run --rm -p 3000:3000 \
  -e NEXT_PUBLIC_SITE_URL=http://localhost:3000 \
  -e NEXTAUTH_URL=http://localhost:3000 \
  -e NEXTAUTH_SECRET=replace-with-a-long-random-secret \
  brian-portfolio
```

Add `RESEND_API_KEY` and `RESEND_FROM_EMAIL` to enable direct contact delivery. The container runs as an unprivileged user.

## Contributing and keeping this guide current

Update this README when routes, setup steps, environment variables, content locations, deployment behavior, or screenshot captures change. Keep command examples aligned with `package.json`, `.env.example`, and the Dockerfile. Use the screenshots to review both viewport sizes after visual updates.

## License

Portfolio content and project work are owned by Brian Bett Kipkoech. Contact Brian before reusing them.
