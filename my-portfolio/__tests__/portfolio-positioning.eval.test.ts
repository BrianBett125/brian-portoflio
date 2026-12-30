import { homepageStackGroups, skillCategories } from "../lib/technologies";
import { getProjects } from "../lib/projects";

describe("portfolio positioning eval", () => {
  test("software engineering story includes backend, frontend/mobile, and data/infrastructure lanes", () => {
    expect(homepageStackGroups.map((group) => group.label)).toEqual([
      "Backend",
      "Frontend & Mobile",
      "Data & Infrastructure",
    ]);
  });

  test("featured projects align with the supplied CV", async () => {
    const skillItems = skillCategories.flatMap((category) => category.items);
    const featuredProjects = await getProjects();

    expect(skillItems).toEqual(expect.arrayContaining(["Java", "Spring Boot"]));
    expect(featuredProjects.map((project) => project.title)).toEqual([
      "Maarifa",
      "SkillUp",
      "Nail It",
      "Polling App",
      "Simple Shell",
      "Developer Portfolio",
    ]);
  });
});
