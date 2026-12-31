import fs from "node:fs";
import path from "node:path";
import { render, screen } from "@testing-library/react";
import PortfolioHome from "../components/PortfolioHome";
import TechnologyBadge from "../components/TechnologyBadge";
import { profile } from "../src/content/profile";

describe("portfolio extension evaluation", () => {
  test("places exactly the requested education records between experience and toolbox", () => {
    const { container } = render(<PortfolioHome />);
    const experience = container.querySelector("#experience")!;
    const education = container.querySelector("#education")!;
    const toolbox = container.querySelector("#toolbox")!;

    expect(experience.compareDocumentPosition(education) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(education.compareDocumentPosition(toolbox) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Education" })).toBeInTheDocument();

    const rows = Array.from(education.querySelectorAll<HTMLElement>("[role='listitem']"));
    expect(rows).toHaveLength(3);
    profile.education.forEach((item) => {
      const row = rows.find((candidate) => candidate.textContent?.includes(item.qualification));
      expect(row).toBeDefined();
      expect(row).toHaveTextContent(item.institution);
      expect(row).toHaveTextContent(item.dateRange);
      expect(row).toHaveTextContent(item.details);
      const credential = row?.querySelector("a");
      expect(credential).toHaveAttribute("href", item.url);
      expect(credential).toHaveAttribute("target", "_blank");
      expect(credential?.getAttribute("rel")).toMatch(/noopener/);
    });
    expect(education).not.toHaveTextContent(/diploma|bachelor/i);
  });

  test("keeps all supplied certificate and transcript links verbatim", () => {
    const expected = [
      "https://drive.google.com/file/d/1trTX3xnu8pVv36RqYz3FcrYn4odt23c-/view?usp=sharing",
      "https://drive.google.com/file/d/1s8vYQh7B4Xcab0EntE67f-lUE4OIUBJK/view?usp=sharing",
      "https://drive.google.com/file/d/1PoWBsPXMHJXpDMJ5wI9WNMHVpCybAELR/view?usp=sharing",
      "https://drive.google.com/file/d/1UoslIGDBzirV8bmXEYEMNvZgMPxoGBDx/view?usp=sharing",
      "https://drive.google.com/file/d/11-gx3o1oJwGk-hlCF65kyY74BMkCnAMi/view?usp=sharing",
      "https://drive.google.com/file/d/15SFHPwmIlln_AZPLreOS85fM23GJWSHR/view?usp=sharing",
      "https://drive.google.com/file/d/1Q7IJk2Q3X3ZDICVzi4YxGdgi9m_e_3_h/view?usp=sharing",
      "https://drive.google.com/file/d/1i_cmh_u-Zwj5g5d1aPl3f5jxD3jmEW9e/view?usp=sharing",
      "https://drive.google.com/file/d/1hqr9KacSk4gt8dPp6lZKRxhIsDJq5UF1/view?usp=sharing",
      "https://drive.google.com/file/d/1neRK0EkXm3ZPvCeWiKoHUKSE1lK8anfn/view?usp=sharing",
      "https://drive.google.com/file/d/10C4kXjj8u-txczy0iDG5k0K3Dc7rYcoF/view?usp=sharing",
      "https://drive.google.com/file/d/1OnK9JU2h4a8Pyh4km-7BQe1qgOk9ao_S/view?usp=sharing",
    ];
    expect(profile.certifications.map((item) => item.url)).toEqual(expected);
    expect(profile.certifications).toHaveLength(12);

    const { container } = render(<PortfolioHome />);
    const certificationLinks = Array.from(container.querySelectorAll<HTMLAnchorElement>("#education .educationCertificates a"));
    expect(screen.getByRole("heading", { name: "Certifications" })).toBeInTheDocument();
    expect(certificationLinks.map((link) => link.href)).toEqual(expected);
    certificationLinks.forEach((link) => {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.rel).toContain("noopener");
    });
  });

  test("formats Ikonex achievements with the same list markers as other experience entries", () => {
    const { container } = render(<PortfolioHome />);
    const role = container.querySelector("#experience-ikonex-systems");
    const list = role?.querySelector(".experienceBody ul");

    expect(role).toHaveTextContent("Key Achievements:");
    expect(list).toBeInTheDocument();
    expect(list).not.toHaveClass("experienceAchievements");
    expect(list?.querySelector("span[aria-hidden='true']")).toBeNull();
    expect(list?.querySelectorAll("li")).toHaveLength(8);
  });

  test("shows every requested integration category without assigning private work to Ikonex", () => {
    const { container } = render(<PortfolioHome />);
    const cards = Array.from(container.querySelectorAll<HTMLElement>("#integrations [data-integration-name]"));
    const expected = [
      ["Google OAuth", "Authentication"], ["GitHub OAuth", "Authentication"],
      ["M-Pesa", "Payments"], ["PayPal", "Payments"],
      ["Africa's Talking", "Communication"], ["KRA", "Tax and Compliance"],
      ["MikroTik", "Network Infrastructure and Authentication"],
      ["FreeRADIUS", "Network Infrastructure and Authentication"],
    ];

    expect(cards).toHaveLength(expected.length);
    expected.forEach(([name, category]) => {
      const card = cards.find((candidate) => candidate.dataset.integrationName === name);
      expect(card).toBeDefined();
      expect(card).toHaveTextContent(category);
      expect(card?.querySelector("img")).toBeInTheDocument();
      if (name !== "Google OAuth" && name !== "GitHub OAuth") {
        expect(card?.querySelector("a")).toBeNull();
        expect(card).not.toHaveTextContent(/Ikonex Systems/);
      }
    });
  });

  test("renders brand-colour tool marks with no grayscale override", () => {
    const brands = ["Python", "Java", "JavaScript", "TypeScript", "C", "Django", "Spring Boot", "React", "Next.js", "HTML", "CSS", "PostgreSQL", "MySQL", "Redis", "Supabase", "Docker", "Linux", "GitHub Actions"];
    const { container } = render(<>{brands.map((brand) => <TechnologyBadge name={brand} key={brand} />)}</>);
    brands.forEach((brand) => expect(container.querySelector(`img[src*='${brand === "Next.js" ? "nextdotjs" : brand === "Spring Boot" ? "springboot" : brand === "GitHub Actions" ? "githubactions" : brand.toLowerCase()}']`)).toBeInTheDocument());

    const globals = fs.readFileSync(path.resolve(process.cwd(), "app/globals.css"), "utf8");
    expect(globals).not.toContain("filter: brightness(0) invert(0.82)");
    expect(globals).toContain('img[src$="/django.svg"]');
    const expectedFills: Record<string, string> = {
      python: "#3776AB", django: "#092E20", javascript: "#F7DF1E", typescript: "#3178C6",
      c: "#A8B9CC", springboot: "#6DB33F", react: "#61DAFB", nextdotjs: "#FFFFFF",
      html5: "#E34F26", postgresql: "#4169E1", mysql: "#4479A1",
      redis: "#FF4438", supabase: "#3FCF8E", docker: "#2496ED", linux: "#FCC624",
      githubactions: "#2088FF",
    };
    for (const [brand, fill] of Object.entries(expectedFills)) {
      const svg = fs.readFileSync(path.resolve(process.cwd(), `public/logos/technologies/${brand}.svg`), "utf8");
      expect(svg).toContain(`fill="${fill}"`);
    }
    const css = fs.readFileSync(path.resolve(process.cwd(), "public/logos/technologies/css.svg"), "utf8");
    expect(css).toContain("#1572B6");
    expect(css).toContain("#33A9DC");
    const java = fs.readFileSync(path.resolve(process.cwd(), "public/logos/technologies/java.svg"), "utf8");
    expect(java).toContain("#0074BD");
    expect(java).toContain("#EA2D2E");
  });
});
