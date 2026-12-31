import { getProjectBySlug, getProjects, projects } from "../lib/projects";

// Authoritative project -> GitHub repository mappings. The exact strings matter:
// capitalization, underscores, and hyphens differ per repo and must be preserved.
const GITHUB_REPO_MAPPINGS: { slug: string; title: string; githubLink: string }[] = [
  { slug: "polling-app", title: "Polling App", githubLink: "https://github.com/BrianBett125/Polling-App" },
  { slug: "maarifa", title: "Maarifa", githubLink: "https://github.com/BrianBett125/Maarifa" },
  { slug: "skillup", title: "SkillUp", githubLink: "https://github.com/BrianBett125/skillup" },
  { slug: "nail-it", title: "Nail It", githubLink: "https://github.com/BrianBett125/Nail_It" },
  { slug: "developer-portfolio", title: "Developer Portfolio", githubLink: "https://github.com/BrianBett125/brian-portoflio" },
];

describe("projects data", () => {
  test.each(GITHUB_REPO_MAPPINGS)(
    "maps $title to its authoritative repository",
    ({ slug, title, githubLink }) => {
      const project = getProjectBySlug(slug);

      expect(project).toBeDefined();
      expect(project?.title).toBe(title);
      // Exact-string check: guards capitalization, underscores, and hyphens.
      expect(project?.githubLink).toBe(githubLink);
      // No accidental surrounding whitespace on the URL.
      expect(project?.githubLink).toBe(project?.githubLink?.trim());
    }
  );

  test("every repository link points at BrianBett125 over https", () => {
    const linked = projects.filter((project) => project.githubLink);

    expect(linked.length).toBeGreaterThan(0);
    for (const project of linked) {
      expect(project.githubLink).toMatch(
        /^https:\/\/github\.com\/BrianBett125\/[\w.-]+$/
      );
    }
  });

  test("does not duplicate project slugs", () => {
    const slugs = projects.map((project) => project.slug);

    expect(new Set(slugs).size).toBe(slugs.length);
  });

  test("stores screenshot pairs and identifies SkillUp as its current live deployment", async () => {
    const published = await getProjects();

    expect(published.every((project) => project.screenshots?.desktop && project.screenshots?.mobile && project.screenshots?.alt)).toBe(true);
    expect(getProjectBySlug("skillup")).toMatchObject({
      teamProject: true,
      screenshots: {
        desktop: "/screenshots/skillup-live-deployment-desktop.webp",
        mobile: "/screenshots/skillup-live-deployment-mobile.webp",
        alt: expect.stringContaining("football-training"),
      },
      githubLinkLabel: "Related repository",
      liveDemoNote: expect.stringContaining("not confirmed as this deployment's source"),
    });
    expect(getProjectBySlug("internet-billing-simulation")?.screenshots).toBeUndefined();
  });

  test("keeps featured projects aligned with the supplied CV", () => {
    expect(getProjectBySlug("maarifa")).toMatchObject({
      techStack: ["Python", "Django", "PostgreSQL", "Redis", "Celery", "Docker", "GitHub Actions", "Google"],
      liveDemoLink: "https://maarifa-virid.vercel.app",
    });
    expect(getProjectBySlug("polling-app")?.solution).toMatch(/HMAC-signed voter cookies.*Row Level Security.*real Postgres/);
    expect(getProjectBySlug("skillup")).toMatchObject({
      category: "Football training",
      techStack: ["Next.js"],
      liveDemoLink: "https://skillup-zeta.vercel.app",
    });
    expect(getProjectBySlug("skillup")?.collaborators).toBeUndefined();
    expect(getProjectBySlug("nail-it")?.collaborators).toEqual(["Njenga Mwangi"]);
    expect(getProjectBySlug("simple-shell")?.collaborators).toEqual(["Jeremy Muthoga"]);
    expect(getProjectBySlug("nail-it")?.solution).toMatch(/quantities, units, and dates.*low-stock alerts, and CSV reports/);
    expect(getProjectBySlug("simple-shell")?.solution).toMatch(/UNIX command-line shell in C.*built-in commands/);
    expect(getProjectBySlug("developer-portfolio")).toMatchObject({
      title: "Developer Portfolio",
      techStack: ["Next.js 15", "React 19", "TypeScript"],
      liveDemoLink: "https://brian-portoflio.vercel.app",
    });
  });

  test("publishes the six projects listed on the supplied CV", async () => {
    const published = await getProjects();

    expect(published.map((project) => project.title)).toEqual([
      "Maarifa",
      "SkillUp",
      "Nail It",
      "Polling App",
      "Simple Shell",
      "Developer Portfolio",
    ]);
    expect(getProjectBySlug("java-from-scratch")).toBeUndefined();
    expect(getProjectBySlug("python-projects")).toBeUndefined();
  });

  test("does not duplicate repository links", () => {
    const links = projects
      .map((project) => project.githubLink)
      .filter((link): link is string => Boolean(link));

    expect(new Set(links).size).toBe(links.length);
  });
});
