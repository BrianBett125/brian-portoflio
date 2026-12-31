import fs from "node:fs";
import path from "node:path";
import { render, screen, within } from "@testing-library/react";
import PortfolioFooter from "../components/PortfolioFooter";
import { footerNavigation } from "../src/content/home";
import { profile } from "../src/content/profile";

describe("portfolio footer navigation and contact links", () => {
  test("uses shrinkable footer tracks and stacks navigation before columns can collide", () => {
    const css = fs.readFileSync(path.resolve(process.cwd(), "components/PortfolioFooter.module.css"), "utf8");

    expect(css).toContain("grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.5fr) minmax(0, 1fr)");
    expect(css).toContain("@media (max-width: 760px)");
    expect(css).toContain(".summary { grid-column: 1 / -1; }");
    expect(css).toContain("@media (max-width: 560px)");
  });

  test("publishes every configured internal destination and direct contact path", () => {
    render(<PortfolioFooter />);
    const explore = screen.getByRole("navigation", { name: "Explore" });
    const connect = screen.getByRole("navigation", { name: "Connect" });

    footerNavigation.forEach(({ label, href }) => {
      expect(within(explore).getByRole("link", { name: label })).toHaveAttribute("href", href);
    });
    expect(within(screen.getByRole("contentinfo")).getByRole("link", { name: profile.email })).toHaveAttribute("href", `mailto:${profile.email}`);
    expect(within(connect).getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", profile.linkedin);
    expect(within(connect).getByRole("link", { name: "GitHub" })).toHaveAttribute("href", profile.github);
    expect(within(connect).getByRole("link", { name: profile.phone })).toHaveAttribute("href", "tel:+254728085834");
    expect(within(screen.getByRole("contentinfo")).getByRole("link", { name: "Back to top" })).toHaveAttribute("href", "#top");
  });
});
