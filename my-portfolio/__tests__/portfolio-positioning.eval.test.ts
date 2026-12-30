import { homepageStackGroups, skillCategories } from "../lib/technologies";
import { projects } from "../lib/projects";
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

  test("Java and Spring Boot are represented without claiming Spring Boot on the plain Java project", () => {
    const skillItems = skillCategories.flatMap((category) => category.items);
    const javaProject = projects.find((project) => project.slug === "java-from-scratch");

    expect(skillItems).toEqual(expect.arrayContaining(["Java", "Spring Boot"]));
    expect(javaProject?.techStack).toEqual(["Java"]);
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
