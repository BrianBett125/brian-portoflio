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

  test("the portfolio presents billing work as a client-safe generic simulation", () => {
    const { container } = render(createElement(PortfolioHome));
    const simulation = screen.getByRole("heading", { name: "Internet billing system" }).closest("[data-project-slug]");

    expect(simulation).toHaveTextContent("Simulation");
    expect(simulation).toHaveTextContent("No client data");
    expect(simulation).not.toHaveTextContent(profile.experience[0].summary);
    expect(simulation).not.toHaveTextContent(/FreeRADIUS|MikroTik|M-Pesa|WireGuard|UAT/);
    expect(simulation).not.toHaveTextContent(/TODO|\[TODO:/i);
    expect(container.querySelector("#work")).toHaveTextContent("Polling App");
  });
});
