import { getProjectBySlug, projects } from "../lib/projects";

// Authoritative project -> GitHub repository mappings. The exact strings matter:
// capitalization, underscores, and hyphens differ per repo and must be preserved.
const GITHUB_REPO_MAPPINGS: { slug: string; title: string; githubLink: string }[] = [
  { slug: "polling-app", title: "Polling App", githubLink: "https://github.com/BrianBett125/Polling-App" },
  { slug: "maarifa", title: "Maarifa", githubLink: "https://github.com/BrianBett125/Maarifa" },
  { slug: "skillup", title: "SkillUp", githubLink: "https://github.com/BrianBett125/skillup" },
  { slug: "nail-it", title: "Nail It", githubLink: "https://github.com/BrianBett125/Nail_It" },
  { slug: "developer-portfolio", title: "Developer Portfolio", githubLink: "https://github.com/BrianBett125/brian-portoflio" },
  { slug: "python-projects", title: "Python Projects", githubLink: "https://github.com/BrianBett125/python-projects" },
];

describe("projects data", () => {
  test("includes Java From Scratch with the correct repository link", () => {
    const project = getProjectBySlug("java-from-scratch");

    expect(project).toBeDefined();
    expect(project).toMatchObject({
      title: "Java From Scratch",
      githubLink: "https://github.com/BrianBett125/java-from-scratch",
      techStack: ["Java"],
    });
    expect(project?.description).toContain("progressive Java learning repository");
  });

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

  test("keeps featured projects aligned with the supplied CV", () => {
    expect(getProjectBySlug("maarifa")).toMatchObject({
      techStack: ["Python", "Django", "PostgreSQL", "Redis", "Celery", "Docker", "GitHub Actions"],
      liveDemoLink: "https://maarifa-virid.vercel.app",
    });
    expect(getProjectBySlug("polling-app")?.solution).toMatch(/HMAC-signed voter cookies.*Row Level Security.*real Postgres/);
    expect(getProjectBySlug("skillup")).toMatchObject({
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
      liveDemoLink: "https://skillup-zeta.vercel.app",
    });
    expect(getProjectBySlug("nail-it")?.solution).toMatch(/quantities, units, and dates.*low-stock alerts, and CSV reports/);
    expect(getProjectBySlug("simple-shell")?.solution).toMatch(/UNIX command-line shell in C.*built-in commands/);
    expect(getProjectBySlug("developer-portfolio")).toMatchObject({
      title: "Developer Portfolio",
      techStack: ["Next.js 15", "React 19", "TypeScript"],
      liveDemoLink: "https://brian-portoflio.vercel.app",
    });
  });

  test("does not duplicate repository links", () => {
    const links = projects
      .map((project) => project.githubLink)
      .filter((link): link is string => Boolean(link));

    expect(new Set(links).size).toBe(links.length);
  });
});
