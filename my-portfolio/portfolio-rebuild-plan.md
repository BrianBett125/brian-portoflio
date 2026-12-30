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

## Continuation verification

- Finished the content layer, typed payment trace reducer and all three outcomes, server-rendered home sections, responsive route styling, dark-only cleanup, unused-asset cleanup, README and screenshot workflow.
- The screenshot command captured the home page at desktop and mobile sizes and captured the four reachable selected project apps. App captures contain third-party branding and unverified sample claims, so they remain `/tmp` review artifacts. Home project visuals stay typographic, and the generic billing simulation contains no client details.
- Toolbox project relationships derive from recorded public project stacks. Tools with no selected-work evidence are plain text; recorded integrations remain a separate text list.
- Removed verified dead components: `BackToTop`, `CursorGlow`, `DeveloperConsole`, `Faq`, `Footer`, `HeroBackground`, legacy `HeroSection`, `MetricsBand`, `MotionEffects`, legacy `Navbar`, `ProjectCard`, `Reveal`, `ScrollProgress`, `SkillsMatrix`, `SystemStatus`, `Testimonials`, `ThemeProvider`, `ThemeToggle`, and `TypewriterTerminal`. Removed their orphaned tests where those components no longer exist, plus unused placeholder images and empty unreferenced `public/og.png`. Removed unused `react-hot-toast`.
- Validation on the continuation: lint passed; `tsc --noEmit` passed; Jest passed (18 suites, 86 tests); production build passed and generated 35 pages; responsive overflow passed at six widths across six routes (36 checks). The command palette is now loaded only after the keyboard shortcut or nav control requests it, and its opening behavior has a regression test.
- Lighthouse mobile ran twice against the production build. Results were 62 and 73 Performance, 100 Accessibility, 100 Best Practices, 100 SEO; LCP was 5.5s and 3.6s, CLS 0, and TBT 700ms and 690ms. The performance target of 95 and LCP target under 2s are not met. Main-thread scripting and run-to-run CPU timing remain the measured gap. Full reports: `/tmp/portfolio-lighthouse-final.json` and `/tmp/portfolio-lighthouse-rerun.json`.
- Final captures: `/tmp/portfolio-shots/portfolio-desktop.png`, `/tmp/portfolio-shots/portfolio-mobile.png`, and `project-{polling-app,maarifa,skillup,nail-it}.png` in the same folder.

## End-to-end verification follow-up

- Removed the hard-coded page-view, project-click, and post-view sample charts from the authenticated analytics dashboard. It now shows a no-data state until a real data source is connected; removed its unused `recharts` dependency and added a regression test.
- Aligned generated Open Graph images to the fixed navy and blue palette, removed remaining all-caps eyebrows, removed the obsolete UI surface aliases, and corrected small-screen interactive target sizing. Spacing declarations now use 4px increments.
- Fixed Story’s desktop grid placement. It previously gave Story copy one grid column and caused excessive wrapping. The page now measures 6,958px at 1440px and 9,886px at 390px, compared with the prompt’s approximate midpoint goals of 5,600px and 8,400px. This is shorter than the prior measurement but remains above those goals.
- Browser width sweep passed 54 combinations: nine public routes × 320, 390, 768, 1024, 1440, and 1920px. The private analytics route could not pass the local auth redirect because `.env.local` lacks `NEXTAUTH_SECRET`, `GITHUB_ID`, and `GITHUB_SECRET`; NextAuth returns its configuration error page, which overflows by 23px at 320px. The authenticated empty state is covered by a unit test.
- Latest production Lighthouse runs were unstable: first Performance 93, Accessibility 100, Best Practices 100, SEO 100; LCP 1.1s, CLS 0, TBT 320ms. Repeat was Performance 74, 100, 100, 100; LCP 5.4s, CLS 0, TBT 290ms. The first run meets the LCP target and both runs meet the CLS, accessibility, best-practices, and SEO thresholds. Neither establishes the 95 Performance target. Reports: `/tmp/portfolio-lighthouse-final-audit.json` and `/tmp/portfolio-lighthouse-final-audit-repeat.json`.
- HTTP checks returned 200 for the home, about, now, projects, project detail, blog, post, contact, RSS, sitemap, robots, and generated Open Graph routes. `/analytics` correctly redirects to sign-in (307). The local sign-in flow cannot complete because auth secrets and GitHub credentials are absent.
- Latest production screenshots were captured and inspected. The public project apps load, but their off-palette UI and unverified sample claims keep those images out of the portfolio; their captures remain in `/tmp/portfolio-shots/` for review.

## Rating follow-up

- Fixed the screenshot workflow to preserve each live app's actual color scheme. Removed Chrome's forced-dark flag and added coverage that keeps a Source link from being paired with a later Live app label. The new screenshots are in `/tmp/portfolio-shots-review/` and were inspected. Polling App, Maarifa, SkillUp, and Nail It all render successfully; their captured UIs use colors outside the portfolio palette, and some display sample values or claims that are not verified for portfolio copy, so the home page keeps its typographic project visuals.
- `npm test -- --runInBand`: 20 suites, 90 tests passed. `npm run typecheck`, `npm run lint`, and `npm run build` passed. The build generated 35 routes. The screenshot command captured the home at desktop and mobile sizes and all four reachable live apps.
- A fresh Lighthouse mobile run against the production build scored Performance 69, Accessibility 100, Best Practices 100, SEO 100; FCP 1.1s, LCP 5.4s, CLS 0, TBT 450ms. This misses the prompt's Performance >= 95 and LCP < 2.0s requirements. The latest run report is `/tmp/portfolio-lighthouse-refresh.json`; earlier runs were materially variable, so the performance result is not stable.
- The prior six-width, 54-route-combination sweep passed. Authenticated analytics still cannot be exercised locally without the NextAuth secret and GitHub provider credentials. The route redirects to sign-in, but its configuration error page is an environment failure, not a usable authentication verification.
- Acceptance is not complete: the mobile performance and LCP gates remain unmet, and actual live-app screenshots were not adopted because their visible third-party palettes and sample values conflict with the portfolio's no-new-hues and no-unverified-claims rules. A 9/10 rating would overstate the measured result until those gaps are resolved.

## Image sizing follow-up

- Expanded the Story portrait and workspace photo from four to five desktop grid columns, giving the adjacent copy seven columns. Increased the desktop `next/image` source hint from 320px to 480px so the browser requests an image suited to its larger rendered width. Mobile remains single-column with its existing 360px and 480px caps.
- Lint, typecheck, and production build passed. Reviewed production captures at 1440px desktop and 390px mobile; both photos are visibly larger on desktop and remain contained on mobile. Captures: `/tmp/portfolio-story-full-height.png` and `/tmp/portfolio-story-mobile-full-height.png`.

## Content and route follow-up

- Confirmed `main` at `6ac734e` is deployed to Vercel. Live HTML contains one `id="about"` on the home page; `/projects`, `/blog`, and `/contact` each render two `/#about` links. Added a regression test that every home navigation target exists.
- Removed `content/blog/hello-world.mdx` and removed the redundant home-page slug filter. Sitemap and RSS still derive from the shared published-post list; tests assert the removed slug is absent while current articles remain. Unknown blog slugs now return a real 404 instead of a 200 response with not-found content.
- Shortened the contact page intro to “Use the form or email me directly.” and the home contact intro to “Open to software engineering roles and collaborations.” Changed SkillUp's project category to “Course marketplace.”
- Content evidence audit: M-Pesa and MikroTik are referenced in current-role content and the payment trace. No supporting integration evidence appears elsewhere for Africa's Talking (SMS notifications), KRA iTax (tax APIs), PayPal, WhatsApp (business messaging), Microsoft (Azure and Power BI), or Google APIs. Google appears as a certificate issuer, which does not support the Google APIs claim. M-Pesa's “Daraja payments API” and MikroTik's “RouterOS” details are also not independently stated elsewhere.
- Baseline before edits: 20 suites, 90 tests, and 35 generated routes (including Hello World). Final checks: 22 suites, 94 tests; lint, typecheck, and production build passed. The final build generated 34 routes.

## Connected platform evidence follow-up

- Kept Safaricom M-Pesa and MikroTik, whose payment and hotspot billing work is described in the current role.
- Documented Africa's Talking as the configurable SMS alert provider in billing work, Google as an optional OAuth provider in Maarifa, and WhatsApp as a possible Nail It Web Share API target. Nail It does not integrate the WhatsApp Business API.
- Removed KRA iTax, PayPal, and Microsoft because no corresponding implementation was found in the project code.

## Signal Phase 0 audit

- Existing request-trace hero, typed project/tool content, and real project screenshot assets are present. The homepage was still carrying education and certificates as a separate long section; those now live on `/about`. The measured homepage height went from 7,402px to 6,739px at 1440px wide, and from 10,732px to 9,720px at 390px wide.
- MDX YAML frontmatter rendered as article text. Added a remark frontmatter parser and a stripping plugin; all three public articles now render without it. `Hello World` is absent from content and remains excluded from blog, sitemap, and RSS tests.
- Project screenshot files are already optimized WebP assets. `next/image` serves them directly with fixed dimensions, alt text, and lazy loading, avoiding a second optimizer pass that failed to load one mobile capture in the local route audit.
- Captured 24 public routes at 1440x900 and 390x844: 48 views, all HTTP 200, zero image failures, zero frontmatter matches, and zero horizontal overflow at those widths. Private `/analytics` was not captured; the local environment lacks `NEXTAUTH_SECRET` and GitHub OAuth credentials, and the unauthenticated route resolves into the unavailable sign-in flow.
- `npm test -- --runInBand`: 25 suites, 100 tests passed. `npm run typecheck` passed. `npm run build` passed and generated 34 routes.
- Connected-platform audit: current entries have content evidence. WhatsApp is only described as a possible target for Nail It's Web Share API; there is no WhatsApp Business API integration. GitHub OAuth is documented for Maarifa but is not listed in the connected-platform row.
- Desktop and mobile route contact sheets: `/tmp/signal-phase0/final/desktop-contact-sheet.png` and `/tmp/signal-phase0/final/mobile-contact-sheet.png`. Full route captures and measurements are in `/tmp/signal-phase0/final/`.

## Signal visual plan

1. **Hero:** preserve the seven-step request-trace state machine and HTML controls; place one lazy 3D canvas behind them, with an SVG/CSS fallback and a simpler mobile trace.
2. **Work:** retain the billing simulation and four public project screenshots; add restrained CSS 3D entry motion and reduce to flat planes when motion is reduced.
3. **Experience and toolbox:** draw one SVG signal through the timeline and connect only tool-to-project relationships already present in typed content.
4. **Story, writing, and contact:** share a quiet signal motif across these sections; keep reading surfaces calm and animate only the real contact request states.
5. **System-wide:** use the existing navy and blue tokens, Geist and Geist Mono, 120/200/400ms interface feedback, keyboard-visible states, and route transitions without adding a loading screen or scroll takeover.

## Signal hero checkpoint

- Added a lazily imported React Three Fiber v9 scene behind the existing seven-step HTML trace. Scene geometry uses the trace reducer state; text, controls, outcomes, and event log remain HTML.
- The desktop canvas is gated by visibility, viewport width, reduced-motion preference, available device memory/cores, and a WebGL2 capability probe. Mobile, reduced-motion, weak-device, and no-WebGL paths retain the existing vertical 2D trace.
- Production capture checks at 1440x900 and 390x844 found one canvas on desktop and none on mobile; both had zero horizontal overflow. Reduced-motion and WebGL-disabled checks showed no canvas or WebGL error panel, while all three simulation controls and the trace stayed present. With JavaScript disabled, the headline, seven stages, and three controls remained visible.
- `npm test -- --runInBand`: 25 suites and 100 tests passed. Typecheck, lint, and production build passed. Lighthouse has not been measured at this checkpoint.
- Desktop and mobile preview captures are in `/tmp/signal-hero-review/hero-desktop.png` and `/tmp/signal-hero-review/hero-mobile.png`.

## Signal home sections checkpoint

- Added restrained CSS 3D entry motion for the four selected project screenshots, a signal path through the experience timeline, and calm reveals for story, writing, and contact. The screenshot-to-case-study transition names follow the project slug.
- Toolbox relationships open to direct case-study links only when the project's recorded public stack includes that tool. Revealed links measure 44px high.
- Removed the root loading fallback. In a production browser context with JavaScript disabled, the home heading, all seven trace stages, and all three simulation controls are visible in server HTML. The page has no horizontal overflow at 390px.
- A production reduced-motion check found 15 reveal wrappers, all visible and untransformed. The desktop and mobile full-page captures loaded all visible project and profile images and measured 1,440px and 390px document widths, respectively.
- Full-page captures: `/tmp/signal-home-sections/home-desktop-loaded.png` and `/tmp/signal-home-sections/home-mobile-loaded.png`. Measured document heights: 6,727px desktop and 9,759px mobile.
- `npm test -- --runInBand`: 25 suites, 100 tests passed. Typecheck, lint, and production build passed; the build generated 34 routes.
- Independent cold review passed after raising revealed toolbox link targets from 32px to the required 44px.

## Signal route interactions checkpoint

- The command palette now animates its backdrop in 120ms and panel in 200ms; the existing global reduced-motion rule disables both. Its keyboard and focus behavior remains covered by the palette suite.
- The contact form now shows a message packet while the real API request is pending, at the endpoint after a confirmed 200 response, and stopped on network errors. A mailto fallback stops at the draft endpoint and continues to say that a draft was prepared. Loading and success use a polite live region; errors use an alert.
- Added contact-form tests for the loading-to-API-success path and network-error path. The test suite now has 26 suites and 102 tests; all pass. Typecheck, lint, and production build pass; the build generated 34 routes.
- Production preview captures at 1,440px and 390px show the contact idle state, a mocked successful API response, and the open command palette. Route responses were HTTP 200 with no horizontal overflow at either width. Captures: `/tmp/signal-route-preview/`.
- The contact screenshots use a local mocked API response. Live email delivery was not attempted because it depends on the configured mail service and credentials.
- Lighthouse identified low contrast on primary buttons and a trace-node accessible-name mismatch. Primary buttons now use the existing navy text token on the blue fill; offscreen reveals keep full text opacity; trace buttons use their visible text as their accessible name. The final accessibility, Best Practices, and SEO scores are each 100.
- Three mobile Lighthouse runs on the final production build scored Performance 89, 97, and 95. The latest score is 95; LCP was 1.1s, CLS 0, and TBT 260ms. Local performance varied across runs (TBT range 190–430ms), so the single 89 score remains recorded as a variance. Reports: `/tmp/signal-lighthouse-mobile-final3.json`, `/tmp/signal-lighthouse-mobile-final4.json`, `/tmp/signal-lighthouse-mobile-final5.json`.
