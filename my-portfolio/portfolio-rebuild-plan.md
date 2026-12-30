# Portfolio rebuild audit and plan

## Baseline

- `npm test -- --runInBand`: 23 suites, 94 tests passed.
- `npm run build`: passed; Next.js generated 35 routes.
- Current desktop and mobile captures: `/tmp/portfolio-prompt-step1/portfolio-desktop.png` and `/tmp/portfolio-prompt-step1/portfolio-mobile.png`.
- `portfolio-codex-master-prompt.md` is ignored by the root `.gitignore` and stays local.

## Audit

- `PortfolioHome.tsx` is 607 lines and owns section data, layout, and three mock project preview panels. Its featured-project list is separate from `lib/projects.ts`.
- `globals.css` is 3,200 lines. Most home section and component styling is global. There are duplicate light-theme selectors even though the live theme is dark only.
- The hero still renders orbit lines, floating labels, and the portrait. `CursorGlow` and the shared card/reveal motion layer are mounted globally.
- The connected-platform list is in `src/content/profile.ts`; project records are in `lib/projects.ts`; blog articles are MDX. Projects do not yet have a shared content module with verified tool relationships for the home page.
- The private Internet Billing System record is currently excluded from project listings because it contains TODO fields. The new trace can use the public profile's confirmed M-Pesa, FreeRADIUS, and MikroTik context, but must not expose client data, endpoints, or private implementation details.
- The app has routes for home, about, analytics, blog and tags, contact, now, projects and case studies, sign-in, and API endpoints. The root layout also owns metadata, JSON-LD, search data, footer, skip link, and global providers.
- Geist Sans is loaded. Montserrat is loaded for a display heading; Geist Mono is not configured. The theme provider and toggle code are still present despite the dark-only behavior.
- The project page contains “Editorial lens”; case studies contain “Editorial takeaway”. Candidate components named in the prompt include several still imported by the app or covered by their own tests, so cleanup must be based on the final import graph, not the candidate list alone.
- Public image assets include project and case-study screenshots. The existing `npm run screenshots` script only captures the portfolio home page, so the screenshot workflow needs to cover project routes before those captures can replace the mock panels.
- Existing routes and infrastructure must remain intact: metadata, JSON-LD, RSS, sitemap, contact validation and submission, command palette, and skip link.

## Plan

1. **Audit and plan** — this document, baseline test/build, route and data audit, and desktop/mobile baseline capture. Stop for review.
2. **Tokens and content layer** — establish the requested font and motion/type/spacing/surface tokens, consolidate verified portfolio content and project/tool relationships, and make project detail pages consume that shared content.
3. **Request trace** — implement the typed pure reducer, all three paths, node explanations, log, autoplay-once behavior, accessible controls, reduced-motion static layout, and reducer tests. Stop for review with desktop/mobile captures.
4. **Home sections** — split home into server-rendered sections, replace the hero decorations with the trace, move the portrait to Story, reorder selected work, replace mock panels with inspected screenshots, shorten the page, and consolidate navigation/toolbox/contact.
5. **Other routes** — align project index and case studies, writing, contact, and remaining public routes without breaking metadata, feeds, sitemap, or form behavior.
6. **Cleanup and verification** — remove only verified dead components and tests, simplify dark-only theme and motion code, fix README/screenshots, verify keyboard and responsive layouts, run tests/build, and measure Lighthouse where the local toolchain permits.

## Review constraints and open verification

- Do not invent performance figures, client details, project impact, testimonials, or live system status.
- The project-capture command needs to launch real project pages locally and save inspectable screenshots. If a route cannot be captured reliably, use a typographic case-study treatment and report the gap.
- At final verification, check horizontal overflow at 320, 390, 768, 1024, 1440, and 1920 CSS pixels; test the trace by keyboard and each reducer path; check reduced motion; and report actual Lighthouse scores or state that they could not be measured.
- The root checkout already contains a local deletion of `Replicate Portfolio Website.md` and an untracked `CLAUDE.md`. Both are preserved and excluded from this task's commit.
