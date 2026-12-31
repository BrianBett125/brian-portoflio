import { getFeaturedProjects, getProjectBySlug, getProjects } from "../src/content/projects";
import { getProjectSlugsUsingTool, projectToolEvidence } from "../src/content/toolbox";

describe("shared portfolio content", () => {
  test("keeps the homepage project order in the shared project records", () => {
    expect(getFeaturedProjects().map((project) => project.title)).toEqual([
      "Polling App",
      "Maarifa",
      "SkillUp",
      "Nail It",
      "Developer Portfolio",
      "Simple Shell",
    ]);
  });

  test("derives tool highlighting only from public project stacks", () => {
    expect(getProjectSlugsUsingTool("Next.js")).toEqual(["skillup", "polling-app", "developer-portfolio"]);
    expect(getProjectSlugsUsingTool("React")).toEqual(["polling-app", "developer-portfolio"]);
    expect(getProjectSlugsUsingTool("PostgreSQL")).toEqual(["maarifa"]);
    expect(getProjectSlugsUsingTool("M-Pesa")).toEqual([]);
    expect(getProjectSlugsUsingTool("Google")).toEqual(["maarifa"]);
    expect(projectToolEvidence.some((evidence) => evidence.projectSlug === "internet-billing-simulation")).toBe(false);
  });

  test("does not route Ikonex billing work as a portfolio case study", async () => {
    expect(getProjectBySlug("internet-billing-simulation")).toBeUndefined();
    expect((await getProjects()).some((project) => project.slug.includes("billing"))).toBe(false);
  });
});
