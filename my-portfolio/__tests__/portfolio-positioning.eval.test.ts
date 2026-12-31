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

  test("the current Ikonex role uses Brian's authorized wording without employer-specific system names", () => {
    const { container } = render(createElement(PortfolioHome));
    const work = container.querySelector("#work");
    const ikonex = container.querySelector("#experience article");
    const currentRole = profile.experience[0];

    expect(work).toHaveTextContent("Polling App");
    expect(work?.querySelectorAll("[data-project-slug]")).toHaveLength(4);
    expect(work).not.toHaveTextContent(/billing|M-Pesa|FreeRADIUS|MikroTik/i);
    expect(ikonex).toHaveTextContent("Ikonex Systems");
    expect(ikonex).toHaveTextContent(currentRole.summary);
    expect(ikonex).toHaveTextContent(currentRole.additionalSummary!);
    expect(ikonex).toHaveTextContent("Key Achievements:");
    currentRole.highlights.forEach((highlight) => expect(ikonex).toHaveTextContent(highlight));
    expect(ikonex).not.toHaveTextContent(/billing|M-Pesa|FreeRADIUS|MikroTik|WireGuard|15 modules/i);
    expect(container.querySelector("#about")).not.toHaveTextContent(/billing/i);
    expect(container.querySelector("#toolbox .toolLayout")).not.toHaveTextContent(/WhatsApp|FreeRADIUS|M-Pesa|MikroTik|WireGuard|AWS/i);
    expect(container.querySelector("#integrations")).not.toHaveTextContent(/Ikonex/i);
    ["M-Pesa", "PayPal", "Africa's Talking", "KRA", "MikroTik", "FreeRADIUS", "Google OAuth", "GitHub OAuth"].forEach((name) => {
      expect(container.querySelector("#integrations")).toHaveTextContent(name);
    });
    expect(profile.valueStatement).not.toMatch(/billing/i);
    expect(profile.now.currentFocus).not.toMatch(/billing/i);
  });
});
