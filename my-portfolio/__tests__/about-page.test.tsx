import { render, screen } from "@testing-library/react";
import AboutPage from "../app/about/page";
import { profile } from "../src/content/profile";

describe("about page", () => {
  test("keeps education and certificates available off the shorter home page", () => {
    render(<AboutPage />);

    expect(screen.getByRole("heading", { level: 1, name: "Software engineering with backend discipline." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Education & certificates" })).toBeInTheDocument();
    expect(screen.getByText("Excellent · 95/100")).toBeInTheDocument();
    expect(screen.getByText("Distinction · 88.41/100")).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /Credential details:/i })).toHaveLength(profile.certifications.length);
  });

  test("links certificates to their recorded destinations and keeps older ones collapsed", () => {
    const { container } = render(<AboutPage />);
    const links = screen.getAllByRole("link", { name: /Credential details:/i });

    expect(links.map((link) => link.getAttribute("href"))).toEqual(profile.certifications.map((item) => item.url));
    links.forEach((link) => {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toMatch(/noopener|noreferrer/);
    });
    expect(container.querySelector("#education details")).not.toHaveAttribute("open");
    expect(container.querySelector('a[download]')).not.toBeInTheDocument();
  });
});
