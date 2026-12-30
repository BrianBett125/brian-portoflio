import { homepageStackGroups, skillCategories } from "../lib/technologies";
import { getProjects } from "../lib/projects";
import { createElement } from "react";
import { render, screen } from "@testing-library/react";
import PortfolioHome from "../components/PortfolioHome";
import { profile } from "../src/content/profile";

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

  test("the portfolio elevates current production work with verified, client-safe detail", () => {
    const { container } = render(createElement(PortfolioHome));
    const currentSystem = screen.getByRole("heading", { name: "Internet Billing System" });

    expect(currentSystem.closest(".current-system-card")).toHaveTextContent(profile.experience[0].summary);
    expect(currentSystem.closest(".current-system-card")).toHaveTextContent("FreeRADIUS");
    expect(currentSystem.closest(".current-system-card")).toHaveTextContent("MikroTik");
    expect(currentSystem.closest(".current-system-card")).toHaveTextContent("M-Pesa");
    expect(currentSystem.closest(".current-system-card")).toHaveTextContent(/15\s*modules covered by UAT/);
    expect(container.querySelector(".current-system-card")).toHaveTextContent("Private client work");
    expect(container.querySelector(".current-system-card")).not.toHaveTextContent(/TODO|\[TODO:/i);
  });
});
