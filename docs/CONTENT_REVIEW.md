# Portfolio content review

**Review phase:** Phase 0
**Source of truth inspected:** `my-portfolio/src/content/`, `content/blog/`, rendered routes, project destinations, and local assets.
**Policy:** Preserve authentic information and working links. Do not invent claims or expose Ikonex Systems/client details.

## Identity and contact

The site identifies Brian Bett Kipkoech as a Nairobi-based software engineer focused on backend and full-stack work. Existing positioning is “Backend systems that keep work moving.” The profile includes email, phone, GitHub, LinkedIn, roles, location, and current-focus statements. Keep this content from the existing profile and check time-sensitive “open to opportunities” and `/now` statements immediately before publication.

The contact page and home section expose email, phone, LinkedIn, and GitHub. These rendered links were inventoried; the profile URL and all project/certificate URLs except LinkedIn could be inspected directly. LinkedIn returned a reCAPTCHA check, so its destination was not confirmed beyond the HTTP response.

## Employer and client confidentiality

Phase 4 initially presented the Ikonex Systems entry with the employer, title, location, dates, and a general responsibility summary. On 2026-12-31 Brian explicitly requested publication of the current-role responsibilities and achievements now present in `my-portfolio/src/content/profile.ts`. The updated statements are Brian-supplied and were not independently verified in this pass. This request does not authorize additional employer-specific system names, architecture, credentials, customer data, screenshots, or an Ikonex case study. The role still has no tool-to-employer association, logo, integration card, or architecture diagram.

## Project content and evidence

| Project | Existing claim to preserve carefully | Evidence / review needed |
| --- | --- | --- |
| Polling App | Real-time polls shared by link/QR; Next.js 15, React 19, TypeScript, Supabase; HMAC-signed voter cookies, RLS, real-Postgres tests | GitHub repo, deployment, and screenshot all responded successfully. Preserve links and team/ownership wording from source. |
| Maarifa | Learning platform with journals, paths, notes, search, progress, spaced repetition, Google/GitHub sign-in and MFA; Python/Django/PostgreSQL/Redis/Celery/Docker/GitHub Actions | Verified against the public [Maarifa repository README](https://github.com/BrianBett125/Maarifa): OAuth/MFA is documented, and its 2026-12-19 suite reports 95.06% coverage above a 95% CI gate. Some dashboard and learning features are feature-flagged; do not imply every feature is enabled in the live deployment. |
| SkillUp | ALX team project used to train footballers. The public deployment presents a training programme, workouts, level progression, and a progress dashboard. Brian's role is described at team level only. | Brian clarified that the repository README is misleading. The live site at [skillup-zeta.vercel.app](https://skillup-zeta.vercel.app) returned HTTP 200, its page title is `SKILLUP — Train smarter. Play better.`, and its desktop/mobile captures show football training. Its static asset paths use Next.js runtime chunks; no further deployed backend stack is claimed. The linked GitHub repository currently contains React/Vite + Express course-marketplace code, so the portfolio keeps that URL as “Related repository” rather than claiming it is the live product source. The repository's author list does not independently verify football-product team attribution, so the portfolio says team project without naming collaborators. It uses optimized captures of the live deployment and makes the repository mismatch visible. |
| Nail It | ALX team construction materials workflow; JavaScript/HTML/CSS/Firebase, site/quantity/unit/date records, roles, low-stock alerts, CSV reports, offline behavior. Authors: Brian Bett and Njenga Mwangi. | Repository and both the recorded deployment and the repository README deployment URL returned 200. Keep existing portfolio link, team attribution, and avoid overstating outcomes. |
| Simple Shell | ALX team C/UNIX shell with command and built-in support. Authors: Brian Kipkoech Bett and Jeremy Muthoga. | Source repository responded. The local project visual is a typographic panel rather than a product screenshot; it is labeled as a project illustration. |
| Developer Portfolio | This portfolio, Next.js/React/TypeScript, case studies, MDX, analytics, contact form | Source and live site responded. External GitHub description still claims theme switching, but current site is dark-only. |

All six projects are present in the archive. Four are featured on the home page: Polling App, Maarifa, SkillUp, and Nail It. Do not omit Simple Shell or Developer Portfolio when redesigning the archive. Do not claim sole authorship for ALX team projects.

## Experience, education, and certificates

Six experience records are present: Ikonex Systems, Upwork, Jeenie Data Services, Genuity Communication Technology, Winners Chapel, and Muhoroni Sugar Factory. Preserve existing employers, titles, locations, and dates unless Brian corrects them; avoid inventing progression, outcomes, or responsibilities.

Phase 0 snapshot: three education records and eight certificates were present. The first three certificates were featured; five were in the “Earlier certificates” disclosure. See the Phase 8 update below for the current user-supplied education and credential links.

## Writing

Three MDX articles are published and appear in home, `/blog`, article routes, tags, RSS, and sitemap:

- “AI Will Not Kill Work. It Will Expose Weak Work.” — 2026-06-20.
- “The AI-Native Engineer Is A Systems Thinker” — 2026-06-12.
- “Building Livelihood When Routine Work Is Automated” — 2026-06-02.

Titles, dates, descriptions, tags, and body text come from the MDX frontmatter/content. Preserve article URLs and wording unless edits are for clarity and are reviewed. Reading time is computed from word count rather than invented.

## Integrations, skills, and placeholder material

The public toolbox groups supported technologies by language, backend, frontend, data, infrastructure/delivery, and engineering practice. Each entry must be present in the core profile stack, a public project stack, or a role record. Project relationships derive from public project stacks; role relationships use explicit role-tool records and exclude Ikonex. Do not add proficiency levels or years without source evidence.

At the end of Phase 4, integration cards showed Google and GitHub OAuth sign-in documented for the Maarifa project. See the Phase 8 update below for the current list. No integration card associates the newly supplied services with an employer.

`profile.testimonials` is empty. `lib/testimonialsData.ts` contains placeholder people/companies and invented quotes and refers to missing avatar files; it is unused. Do not publish those testimonials or use the missing avatars.

## Contact behavior and verification limits

Client validation requires a valid email and a 10–5,000 character message. The server validates again, checks a honeypot, applies an in-memory five-per-minute limit, and sends through Resend when both server environment values exist. If delivery is not configured, the client opens a `mailto:` draft and reports that a draft was prepared. Do not describe that fallback as an email being sent. No real contact submission, OAuth login, or credentialed analytics session was attempted in this audit.

## Open content questions for later phases

1. Is there a correct source repository for the live SkillUp football-training product? The currently linked repository contains a course marketplace and remains labeled as related, not as the confirmed deployment source.
2. Are the current `/now` statements and “open to opportunities” wording still accurate when the final redesign is ready?
3. Is a current CV available? No CV PDF is present in `public/cv/` and no download action is currently shown.

## External link check

The 20 rendered HTTP(S) destinations returned 200. All six source repositories, five live deployments, seven certificate files, and GitHub profile exposed readable destinations; LinkedIn returned a reCAPTCHA page and remains unverified. This was a status/title check, not a full content/legal review of each external service.

## Phase 8 — Brian-supplied education, credential links, and integrations

On 2026-12-31 Brian supplied the three education records and all 12 exact Google Drive credential/transcript destinations now present in `profile.ts`. The homepage renders exactly those three records between Professional Experience and Toolbox; `/about` keeps its existing education-and-certificates section. The Diploma in Information Communication Technology and any bachelor's degree claim are excluded.

All 12 supplied credential URLs were requested and returned HTTP 200 with page titles matching the expected credential/transcript names. Google Drive pages included sign-in-related markup, so anonymous view/download access is inconclusive; the user-provided URLs are preserved exactly, including `?usp=sharing`.

Brian also authorized listing M-Pesa, PayPal, Africa's Talking, KRA, MikroTik, and FreeRADIUS as services he personally integrated in other projects, including private repositories. The cards use the requested categories, concise high-level descriptions, and locally hosted brand marks. They do not associate those six entries with an employer or project. Google OAuth and GitHub OAuth remain linked to their documented Maarifa project. No credentials, private repository URLs, implementation details, customer data, or proprietary workflows were added.

Professional Experience uses consistent date, role, organization, and details presentation. No correction was needed; all six existing records and the user's current Ikonex wording remain unchanged.
