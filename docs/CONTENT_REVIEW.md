# Portfolio content review

**Review phase:** Phase 0
**Source of truth inspected:** `my-portfolio/src/content/`, `content/blog/`, rendered routes, project destinations, and local assets.
**Policy:** Preserve authentic information and working links. Do not invent claims or expose Ikonex Systems/client details.

## Identity and contact

The site identifies Brian Bett Kipkoech as a Nairobi-based software engineer focused on backend and full-stack work. Existing positioning is “Backend systems that keep work moving.” The profile includes email, phone, GitHub, LinkedIn, roles, location, and current-focus statements. Keep this content from the existing profile and check time-sensitive “open to opportunities” and `/now` statements immediately before publication.

The contact page and home section expose email, phone, LinkedIn, and GitHub. These rendered links were inventoried; the profile URL and all project/certificate URLs except LinkedIn could be inspected directly. LinkedIn returned a reCAPTCHA check, so its destination was not confirmed beyond the HTTP response.

## Employer and client confidentiality: required review

The current Ikonex entry is attributed to the Software Engineer role and currently reveals:

- The named product area and specific backend technologies.
- Named payment, messaging, and network providers/protocols.
- Authentication, device-registration, deployment, performance, and operational workflows.
- Scale and testing-volume claims, plus documentation responsibilities.

The home timeline shows the role summary and first two highlights without expansion; the remaining highlights are in a disclosure. The toolbox can associate role technologies with the employer, and three integration cards explicitly name Ikonex. Hiding a detail in a disclosure does not remove the confidentiality exposure. The implementation specification allows the employer, role, dates, and only a high-level responsibility description until authorization is provided. Generalize/remove the implementation, provider, infrastructure, and quantitative details before those sections are redesigned or published. Do not build a case study or architecture diagram from this work.

## Project content and evidence

| Project | Existing claim to preserve carefully | Evidence / review needed |
| --- | --- | --- |
| Polling App | Real-time polls shared by link/QR; Next.js 15, React 19, TypeScript, Supabase; HMAC-signed voter cookies, RLS, real-Postgres tests | GitHub repo, deployment, and screenshot all responded successfully. Preserve links and team/ownership wording from source. |
| Maarifa | Learning platform with journals, paths, notes, search, progress, spaced repetition, Google/GitHub sign-in and MFA; Python/Django/PostgreSQL/Redis/Celery/Docker/GitHub Actions | GitHub and deployment responded successfully. Verify the 95% test-coverage floor and detailed auth/CI claims against the project source before retaining them. |
| SkillUp | ALX team capstone course marketplace using Next.js/TypeScript/PostgreSQL/Tailwind | The record/repository say course marketplace, but current live deployment title and desktop/mobile screenshots show football training, sample XP/streaks, and paid access. Current screenshot alt text also says football. This is a real content/link mismatch; confirm the correct product URL and use an authentic matching screenshot. Keep the team-project attribution. |
| Nail It | ALX team construction materials workflow; JavaScript/HTML/CSS/Firebase, site/quantity/unit/date records, roles, low-stock alerts, CSV reports, share sheet/clipboard | Repository and deployment responded. Keep team attribution and do not overstate outcomes. |
| Simple Shell | ALX team C/UNIX shell with command and built-in support | Source repository responded. The local project visual is a typographic panel rather than a product screenshot; label it as an illustration if reused. |
| Developer Portfolio | This portfolio, Next.js/React/TypeScript, case studies, MDX, analytics, contact form | Source and live site responded. External GitHub description still claims theme switching, but current site is dark-only. |

All six projects are present in the archive. Four are featured on the home page: Polling App, Maarifa, SkillUp, and Nail It. Do not omit Simple Shell or Developer Portfolio when redesigning the archive. Do not claim sole authorship for ALX team projects.

## Experience, education, and certificates

Six experience records are present: Ikonex Systems, Upwork, Jeenie Data Services, Genuity Communication Technology, Winners Chapel, and Muhoroni Sugar Factory. Preserve existing employers, titles, locations, and dates unless Brian corrects them; avoid inventing progression, outcomes, or responsibilities.

Three education records and eight certificates are present. The first three certificates are featured; five are in the “Earlier certificates” disclosure. Seven certificate links point to Google Drive and returned 200 with recognizable file titles. The ALX Software Engineering certificate is a local PDF and exists. “View” is the visible link text for certificates; component aria labels add the credential name.

## Writing

Three MDX articles are published and appear in home, `/blog`, article routes, tags, RSS, and sitemap:

- “AI Will Not Kill Work. It Will Expose Weak Work.” — 2026-06-20.
- “The AI-Native Engineer Is A Systems Thinker” — 2026-06-12.
- “Building Livelihood When Routine Work Is Automated” — 2026-06-02.

Titles, dates, descriptions, tags, and body text come from the MDX frontmatter/content. Preserve article URLs and wording unless edits are for clarity and are reviewed. Reading time is computed from word count rather than invented.

## Integrations, skills, and placeholder material

The typed skills list includes technologies grouped by language, backend, frontend, data, infrastructure, and integrations. Home tool/project relationships derive from recorded public project stacks; role relationships also draw from profile experience and therefore require the Ikonex confidentiality review. Do not turn unverified skills into proficiency levels or years.

Integration records include current-role vendor cards and a project OAuth entry. Current-role integration context must be reviewed as described above, and no card should imply a vendor partnership or endorsement.

`profile.testimonials` is empty. `lib/testimonialsData.ts` contains placeholder people/companies and invented quotes and refers to missing avatar files; it is unused. Do not publish those testimonials or use the missing avatars.

## Contact behavior and verification limits

Client validation requires a valid email and a 10–5,000 character message. The server validates again, checks a honeypot, applies an in-memory five-per-minute limit, and sends through Resend when both server environment values exist. If delivery is not configured, the client opens a `mailto:` draft and reports that a draft was prepared. Do not describe that fallback as an email being sent. No real contact submission, OAuth login, or credentialed analytics session was attempted in this audit.

## Open content questions for later phases

1. Which URL and genuine screenshot represent the SkillUp course marketplace? The current live link and image show a different football-training product.
2. Is the Maarifa 95% CI coverage floor still accurate and public? Verify it against the project source before retaining it.
3. Has Ikonex approved any public implementation detail beyond employer, role, dates, and high-level responsibilities? Until explicit authorization, assume no.
4. Are the current `/now` statements and “open to opportunities” wording still accurate when the final redesign is ready?
5. Is a current CV available? No CV PDF is present in `public/cv/` and no download action is currently shown.

## External link check

The 20 rendered HTTP(S) destinations returned 200. All six source repositories, five live deployments, seven certificate files, and GitHub profile exposed readable destinations; LinkedIn returned a reCAPTCHA page and remains unverified. This was a status/title check, not a full content/legal review of each external service.
