# Portfolio redesign audit

**Audit phase:** Phase 0, repository discovery and baseline
**Repository revision:** `5a410634` (`origin/main`, 2026-12-31)
**Application root:** `my-portfolio/`
**Scope:** read-only inspection and baseline verification. No application code or existing assets were modified.

## Instruction and repository context

- Read the full root `CLAUDE.md` and `IMPLEMENTATION.md` before starting. No `docs/REDESIGN_PROGRESS.md` existed at the start of this audit.
- `CLAUDE.md` governs the whole repository, as requested. There are no nested `CLAUDE.md` or `AGENTS.md` files.
- The repository is configured with `claude.mode=solo`. Work is on `portfolio-audit`, based on `origin/main`.
- The root `CLAUDE.md` and `IMPLEMENTATION.md` are untracked input files. They were preserved and are not part of the audit deliverables.
- The repository contains an older `my-portfolio/portfolio-rebuild-plan.md` with historical checks and previous phase notes. Those notes were treated as context, not as evidence for this baseline.

## Architecture

The deployed application is a Next.js 15.5.9 App Router site in `my-portfolio/`, using React 19.1, TypeScript, Tailwind CSS 4, CSS Modules, Geist Sans/Mono, Framer Motion, and React Three Fiber/Three.js for the optional desktop request-trace scene. `next.config.ts` enables MDX, static route generation, standalone output, and strict React mode. The root `package.json` is in the nested app directory; npm is the established package manager.

Portfolio content is primarily typed and centralized in `src/content/`: profile and career data, project records, home copy and navigation, skills/tool relationships, design/motion tokens, and request-trace state/copy. The home page composes server-rendered sections from `components/home/`. Blog content lives in three MDX files under `content/blog/`; `lib/posts.ts` parses frontmatter, derives reading time and a table of contents, and excludes drafts in production. Shared route helpers, contact validation/rate limiting, XML escaping, project wrappers, and auth configuration live under `lib/`.

The root layout owns navigation, footer, providers, skip link, global metadata/JSON-LD, command palette data, and toast UI. Project pages and blog pages use dynamic route segments with static params and per-page Open Graph images. Styling is split between global tokens/Tailwind utilities and local CSS Modules. The browser screenshot workflow is `npm run screenshots`; it visits external project deployments and writes into `public/screenshots` by default, so it is not a safe baseline capture command without overriding `PORTFOLIO_SCREENSHOT_DIR`.

Deployment targets Vercel (`vercel.json`) and a Node 22 standalone Docker image (`Dockerfile`). The application has a Prisma SQLite schema and checked-in development database, but the analytics dashboard currently has no connected data source. NextAuth/GitHub protects `/analytics`; Resend handles contact delivery when configured. The public app can render without those services.

## Route inventory

| Route | Type and purpose | Baseline |
| --- | --- | --- |
| `/` | Home; hero, request simulation, selected projects, experience, toolbox/integrations, About, writing, contact links | 200 |
| `/about` | About biography plus education and certificates | 200 |
| `/projects` | Six-project index and technology filters | 200 |
| `/projects/[slug]` | Published case-study pages: `maarifa`, `skillup`, `nail-it`, `polling-app`, `simple-shell`, `developer-portfolio` | All six 200 |
| `/blog` | Three published MDX articles | 200 |
| `/blog/[slug]` | Article pages for `ai-will-not-kill-work-it-will-expose-weak-work`, `the-ai-native-engineer-is-a-systems-thinker`, and `building-livelihood-when-routine-work-is-automated` | All three 200 |
| `/blog/tags/[tag]` | Tag pages generated from article metadata: `AI`, `Work`, `Engineering`, `Livelihood`, `Careers`, `Systems`, `Backend` | All seven 200 |
| `/contact` | Contact details and form | 200; delivery depends on Resend configuration |
| `/now` | Current focus, learning, and note | 200 |
| `/analytics` | Private dashboard | 307 to sign-in with a local test-only NextAuth secret; without a secret, NextAuth returns 500 |
| `/api/auth/[...nextauth]` | NextAuth handler for GitHub OAuth and session APIs | Config-dependent |
| `/api/auth/signin` | Custom sign-in page | 200; no GitHub provider is configured locally |
| `/api/contact` | Contact form POST handler | Route exists; no live delivery was attempted |
| NextAuth endpoints | `/api/auth/providers`, `/session`, `/csrf`, `/signin/github`, `/callback/github`, `/signout` are served by the catch-all handler | Configuration-dependent; no OAuth flow was attempted |
| `/robots.txt`, `/sitemap.xml`, `/rss.xml` | Search and syndication resources | All 200 |
| `/favicon.png`, `/site.webmanifest` | Public browser icon and web manifest assets | Both 200 |
| `/icon.png`, `/apple-icon.png` | App Router-generated site and Apple icons | Generated by the build; files are present |
| `/opengraph-image`, `/projects/[slug]/opengraph-image`, `/blog/[slug]/opengraph-image` | Generated social-sharing images | Home, all six project, and all three article images return 200 |

The production build reports 34 route entries, including generated project, article, tag, and image routes. A browser spot check and an HTTP sweep covered each public route above. `/analytics` was checked in both local configurations: missing `NEXTAUTH_SECRET` produces a NextAuth configuration error; setting a disposable local-only secret restores the expected middleware redirect to sign-in. The configured provider endpoint returned `{}` because GitHub OAuth credentials were not available. The sign-in page currently has no visible empty-provider explanation.

## Component and interaction inventory

The application-owned React component files inspected are: `AnalyticsDashboard`, `AnalyticsSessionProvider`, `BlogCard`, `CommandPalette`, `ContactForm`, `CopyEmail`, `PortfolioFooter`, `PortfolioHome`, `PortfolioNav`, `ProjectBento`, `ProjectFilters`, `ProjectScreenshot`, `Providers`, `RequestTrace`, `SignalScene`, `Toaster`, `ContactSection`, `EducationSection`, `ExperienceSection`, `HeroSection`, `SelectedWorkSection`, `SignalReveal`, `StorySection`, `ToolboxSection`, and `WritingSection`. Route-level components also include `AnalyticsLayout` (`app/analytics/layout.tsx`), `SignInLayout` (`app/api/auth/signin/layout.tsx`), `ProjectsLayout` (`app/projects/layout.tsx`), and `PageTemplate` (`app/template.tsx`). Route modules provide the home, About, analytics, sign-in, contact, article/tag, project, error, and not-found pages plus RSS, sitemap, robots, icon, and Open Graph handlers.

| Area | Components and behavior |
| --- | --- |
| Global shell | `PortfolioNav` provides section links, active-section tracking, a responsive menu and Escape close. `PortfolioFooter` provides route/social/contact links and dynamic year. `Providers` supplies reduced-motion configuration, Vercel Analytics on Vercel, and lazy command-palette loading. `Toaster` wraps Sonner. |
| Search | `CommandPalette` opens by Cmd/Ctrl+K or navigation button, searches routes/projects/articles, supports arrows/Enter/Escape, and manages focus return. |
| Home | `PortfolioHome` composes `HeroSection`, `SelectedWorkSection`, `ExperienceSection`, `ToolboxSection`, `StorySection`, `WritingSection`, and `ContactSection`. `SignalReveal` reveals content when observed and disables transforms for reduced motion. |
| Request simulation | `RequestTrace` uses a reducer from `src/content/request-trace.ts` to show generic Client → API → Authentication → Database → Background job → Response flows, three scenarios (normal, duplicate, timeout), node descriptions, status and event log. A lazily loaded `SignalScene` adds a gated desktop WebGL visualization. The privacy disclosure is visible. |
| Projects | `ProjectFilters` filters six project records by actual recorded technology. `ProjectBento` links each card to its case study. `ProjectScreenshot` switches between project desktop/mobile WebP screenshots by viewport. Case studies expose description, problem, role where supplied, solution, outcome, decisions, architecture, stack rationale, and live/source links. |
| Experience and toolbox | Experience entries use accessible native `details` disclosure, including a current-role summary and additional responsibilities. Toolbox groups use native disclosures; evidenced technologies reveal project/role links. Integration cards use local brand assets and context links. |
| Writing | `BlogCard`, article pages, tag filters, frontmatter-derived reading time/TOC, previous/next navigation, JSON-LD, RSS, and sitemap are present. |
| Contact | `CopyEmail` uses Clipboard API with fallback and toast. `ContactForm` validates email/message, includes a honeypot, shows pending/success/error feedback, POSTs to `/api/contact`, and uses mailto fallback when delivery is not configured. The API applies Zod validation and an in-memory limit of five requests per minute. No real message was sent during this audit. |
| Other routes | `/about` includes education/certificates; `/now` hides profile fields marked unverified; not-found and error routes provide recovery actions. Analytics is session-gated and has an explicit no-data empty state after authentication. |
| Route wrapper | `PageTemplate` provides a template boundary around route children, which remounts its subtree on navigation. `ProjectsLayout` supplies project metadata. `AnalyticsLayout` supplies `SessionProvider`; `SignInLayout` supplies sign-in metadata. These wrappers contain no additional user controls. |

## Assets and content sources

- Local identity photography: `public/images/brian-bett-profile.png` and `public/images/brian-bett-at-work.jpeg`.
- Project image pairs: `maarifa`, `skillup`, `nail-it`, `polling-app`, `simple-shell`, and `developer-portfolio`, each with `-desktop.webp` and `-mobile.webp` files in `public/screenshots/` (12 files). The files exist and are compact. The SkillUp pair is the exception in content accuracy: both portray football training, not a course marketplace.
- Integration logos in `public/logos/`: `mpesa.png`, `africastalking.png`, `mikrotik.svg`, and `google-g.png` are referenced by current home content. Three integration cards are attributed to the current employer and inherit its confidentiality risk. `microsoft.svg` and `paypal.svg` are present but unused.
- Other public image assets: `favicon.png`, `site.webmanifest`, and framework/sample SVGs `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, and `window.svg`. The SVGs are present but not referenced by the current rendered app. App Router icons `app/icon.png` and `app/apple-icon.png` are present.
- Certificate/CV assets: `public/certifications/alx-software-engineering.pdf` exists; `public/cv/README.md` documents that no current CV PDF is present, and no CV download action is shown.
- All 24 checked local image, logo, project screenshot, icon/manifest, and certificate/readme paths exist. `ProjectScreenshot` uses fixed dimensions and lazy loading but sets `unoptimized`, which is a performance trade-off to revisit only with image evidence.
- `lib/testimonialsData.ts` contains fabricated placeholder names, organizations, quotes, and missing avatar paths. It is not imported by the application; `profile.testimonials` is intentionally empty. Do not publish or revive this data.

## Existing external destinations

The rendered site exposes 20 HTTP(S) destinations: GitHub and LinkedIn profile links; six project repositories; five live project/portfolio deployments; and seven Google Drive certificate files. All 20 returned HTTP 200 in the audit. GitHub, live-app, and Drive page titles were read and matched their destination at a basic level. LinkedIn returned a browser-check/reCAPTCHA page, so the profile itself could not be inspected. The SkillUp live page title is “SKILLUP — Train smarter. Play better.” and is a football-training product, which conflicts with its case-study copy and repository description.

Project repositories:

- [Polling App](https://github.com/BrianBett125/Polling-App) · [live app](https://polling-app-green.vercel.app/)
- [Maarifa](https://github.com/BrianBett125/Maarifa) · [live app](https://maarifa-virid.vercel.app/)
- [SkillUp](https://github.com/BrianBett125/skillup) · [live app](https://skillup-zeta.vercel.app/)
- [Nail It](https://github.com/BrianBett125/Nail_It) · [live app](https://nail-it-iota.vercel.app/)
- [Simple Shell](https://github.com/BrianBett125/simple_shell)
- [Developer Portfolio](https://github.com/BrianBett125/brian-portoflio) · [live app](https://brian-portoflio.vercel.app/)

The profile destinations are [GitHub](https://github.com/BrianBett125) and [LinkedIn](https://linkedin.com/in/brian-bett-kipkoech). The seven certificate destinations are stored in `src/content/profile.ts` and all resolve to Google Drive pages. The page also exposes `mailto:` and `tel:` links; these are browser actions and were not externally submitted.

Certificate URLs (all returned HTTP 200; titles were read from Drive):

- AI for Developers II: <https://drive.google.com/file/d/1trTX3xnu8pVv36RqYz3FcrYn4odt23c-/view>
- Stanford Data Science: <https://drive.google.com/file/d/11-gx3o1oJwGk-hlCF65kyY74BMkCnAMi/view>
- Digital Skills for Africa: <https://drive.google.com/file/d/15SFHPwmIlln_AZPLreOS85fM23GJWSHR/view>
- Introduction to AI: <https://drive.google.com/file/d/1Q7IJk2Q3X3ZDICVzi4YxGdgi9m_e_3_h/view>
- Maximize Productivity with AI Tools: <https://drive.google.com/file/d/1i_cmh_u-Zwj5g5d1aPl3f5jxD3jmEW9e/view>
- Computer Applications: <https://drive.google.com/file/d/1hqr9KacSk4gt8dPp6lZKRxhIsDJq5UF1/view>
- Basic Certificate Course: <https://drive.google.com/file/d/10C4kXjj8u-txczy0iDG5k0K3Dc7rYcoF/view>

## Baseline checks

Environment: Node `v22.22.1`; actual npm `9.2.0`; `package.json` declares `npm@10.8.2`. The project reports Next.js `15.5.9`, React `19.1.0`, and TypeScript `5.9.2`. `npm ls --depth=0` also reported four extraneous transitive packages.

| Command / check | Result |
| --- | --- |
| `npm run lint` | Pass, no ESLint warnings/errors; Next prints that `next lint` is deprecated and will be removed in Next 16. |
| `npm run typecheck` | Pass (`tsc --noEmit`). |
| `npm test -- --runInBand` | Pass: 26 suites, 103 tests, zero snapshots. This includes the existing `portfolio-positioning.eval.test.ts`; no tests were added. |
| `npm run build` | Pass. Next compiled, linted/type-checked, generated static pages, and produced standalone output. Home first-load JS is 155 kB; shared JS is 103 kB. |
| Production server route sweep | Public routes, tag routes, static resources and generated Open Graph routes returned 200. `/analytics` redirected with a test-only local secret. |
| Responsive sweep | Seven representative routes (`/`, `/about`, `/projects`, `/projects/skillup`, `/blog`, `/contact`, `/now`) at 320, 375, 390, 430, 768, 1024, 1280, 1440, and 1920 CSS px: 63/63 checks had no horizontal overflow. |
| Baseline screenshots | `/tmp/brian-portfolio-phase0/home-desktop.png` (1440×900) and `home-mobile.png` (390×844), visually inspected. |
| External links | 20 HTTP(S) links returned 200; LinkedIn is not fully verifiable due to reCAPTCHA. No form submission or third-party OAuth was attempted. |

The screenshots show an editorial dark navy/blue system with a warm orange action color, oversized hero text, a compact responsive navigation, a six-stage trace, and project screenshots. The first viewport is balanced at the checked sizes. The home page is long and includes project visuals with product palettes that differ from the portfolio surface; visual consistency and content accuracy should be considered during redesign.

## Findings and risks for later phases

1. **High — current-role confidentiality.** `src/content/profile.ts` publicly names Ikonex Systems and a billing product, and includes specific backend/vendor/network/security integrations, device-registration and deployment workflows, plus scale and testing-volume claims. The experience section and integration cards link these details to the current employer. This exceeds the implementation spec’s allowed high-level role description and could expose employer architecture/operations. Phase 0 leaves it untouched; content must be generalized or cleared before redesign publication.
2. **High — SkillUp mismatch.** Its record, category, and GitHub repository describe a course marketplace, while both screenshot assets and the live deployment are a football-training product. Verify the correct deployment and authentic course-marketplace image before using either link/image in redesigned project surfaces.
3. **High — unverified project claims.** Maarifa’s 95% CI coverage floor is repeated in `keyDecisions`, `impact`, architecture, and stack rationale. The portfolio repository alone does not verify this claim; confirm against the actual project source or remove it. Other external project implementation details should also be checked against their repositories before being expanded.
4. **Medium — private auth configuration.** A production server without `NEXTAUTH_SECRET` returns 500 on `/analytics` and auth provider APIs. With a local-only secret, `/analytics` correctly redirects to the custom sign-in page, but an empty provider list yields a blank sign-in state. Credentials are intentionally unavailable in this audit.
5. **Medium — contact delivery is configuration-dependent.** Without Resend key/sender configuration the API returns a mailto fallback. Unit tests cover validation and response handling, but live mail delivery and production spam/rate-limit behavior were not verified. The in-memory limiter is per process, not shared across multiple instances.
6. **Medium — stale documentation.** The root README describes light/dark mode and package/dependency versions that no longer match the dark-only Next 15 application. `my-portfolio/README.md` is closer to the current architecture. The GitHub repository description also mentions theme switching, which the current implementation does not offer.
7. **Low — unused placeholder data and asset workflow.** `lib/testimonialsData.ts` is unused and contains fake testimonials; several legacy technology/icon assets are not referenced. The screenshot script targets external deployments and defaults to overwriting public screenshot assets, so future review captures should use a temporary output folder.

## Phase 0 boundary

The baseline is recorded and the requested audit/content/progress documents are created. No redesign, content edit, asset replacement, dependency change, or form submission occurred. The issues above are observations for sequential follow-up, not Phase 0 implementation changes.
