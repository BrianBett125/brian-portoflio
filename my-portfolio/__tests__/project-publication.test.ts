import { getProjects, getProjectBySlug, isPublishedProject, projects } from "../lib/projects";

describe("public project publication", () => {
  test("only exposes case studies with verified public details", async () => {
    const published = await getProjects();

    expect(published).toHaveLength(6);
    expect(published.map((project) => project.title)).toEqual(expect.arrayContaining([
      "Maarifa",
      "Polling App",
      "SkillUp",
      "Nail It",
      "Developer Portfolio",
      "Simple Shell",
    ]));
    expect(published.every(isPublishedProject)).toBe(true);
    expect(published.flatMap((project) => [project.problem, project.solution, project.impact, ...project.techStack])).not.toContainEqual(expect.stringContaining("[TODO:"));
  });

  test("keeps Ikonex billing work out of project records and routes", () => {
    expect(isPublishedProject(getProjectBySlug("simple-shell")!)).toBe(true);
    expect(isPublishedProject(getProjectBySlug("developer-portfolio")!)).toBe(true);
    expect(projects.some((project) => project.slug.includes("billing"))).toBe(false);
    expect(getProjectBySlug("internet-billing-simulation")).toBeUndefined();
  });

  test.each([
    ["description", { description: "[TODO: confirm]" }],
    ["team credits", { collaborators: ["[TODO: confirm]"] }],
    ["engineering decisions", { keyDecisions: ["[TODO: confirm]"] }],
    ["deployment note", { liveDemoNote: "[TODO: confirm]" }],
    ["repository link label", { githubLinkLabel: "[TODO: confirm]" }],
    ["screenshot description", { screenshots: { desktop: "/desktop.webp", mobile: "/mobile.webp", alt: "[TODO: confirm]" } }],
  ])("excludes TODO content in rendered %s", (_field, changes) => {
    expect(isPublishedProject({ ...projects[0], ...changes })).toBe(false);
  });
});
