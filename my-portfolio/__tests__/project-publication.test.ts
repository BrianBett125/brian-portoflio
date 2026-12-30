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

  test("keeps the billing simulation out of public project routes", () => {
    expect(isPublishedProject(getProjectBySlug("simple-shell")!)).toBe(true);
    expect(isPublishedProject(getProjectBySlug("developer-portfolio")!)).toBe(true);
    const simulation = projects.find((project) => project.slug === "internet-billing-simulation");
    expect(simulation).toBeDefined();
    expect(isPublishedProject(simulation!)).toBe(false);
    expect(getProjectBySlug("internet-billing-simulation")).toBeUndefined();
  });
});
