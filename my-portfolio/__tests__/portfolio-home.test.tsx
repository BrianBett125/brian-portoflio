import { render, screen, within } from "@testing-library/react";
import PortfolioHome from "../components/PortfolioHome";
import { profile } from "../src/content/profile";
import { homeNavigation } from "../src/content/home-copy";

describe("resume portfolio home", () => {
  test("renders the requested sections and content-backed experience", () => {
    const { container } = render(<PortfolioHome />);

    expect(screen.getByRole("heading", { level: 1, name: "Backend systems that keep work moving." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Selected work" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Experience" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Education" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Toolbox" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "About" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Writing" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Have a system to build or improve?" })).toBeInTheDocument();
    ["Ikonex Systems", "Genuity Communication Technology", "Jeenie Data Services"].forEach((company) => {
      expect(container).toHaveTextContent(company);
    });
    expect(container.querySelectorAll('#experience [role="listitem"]')).toHaveLength(profile.experience.length);
    expect(container.querySelectorAll('#education [role="listitem"]')).toHaveLength(3);
    expect(container.querySelector("#experience")?.compareDocumentPosition(container.querySelector("#education")!)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(container.querySelector("#education")?.compareDocumentPosition(container.querySelector("#toolbox")!)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    const experienceItems = Array.from(container.querySelectorAll<HTMLElement>('#experience [role="listitem"]'));
    profile.experience.forEach((role) => {
      const item = experienceItems.find((entry) => entry.textContent?.includes(role.role));
      expect(item).toBeDefined();
      expect(item).toHaveTextContent(role.company);
      expect(item).toHaveTextContent(`${role.startDate} — ${role.endDate}`);
    });
    expect(container.querySelector("#experience article")?.tagName).toBe("ARTICLE");
    expect(container.querySelectorAll("#experience .experienceEntry > details")).toHaveLength(profile.experience.length - 1);
    expect(container.querySelector("#experience article")).toHaveTextContent(profile.experience[0].summary);
    expect(container.querySelector("#experience article")).toHaveTextContent(profile.experience[0].additionalSummary!);
    expect(container.querySelector("#experience article")).toHaveTextContent("Key Achievements:");
    profile.experience[0].highlights.forEach((highlight) => {
      expect(container.querySelector("#experience article")).toHaveTextContent(highlight);
    });
    expect(container.querySelector("#experience article")).not.toHaveTextContent(/billing|FreeRADIUS|M-Pesa|MikroTik|WireGuard/i);
    expect(screen.getByText("Open to software engineering roles and collaborations.")).toBeInTheDocument();
  });

  test("provides an anchor target for every home navigation link", () => {
    const { container } = render(<PortfolioHome />);

    homeNavigation.forEach(({ sectionId }) => {
      expect(container.querySelector(`#${sectionId}`)).not.toBeNull();
    });
  });

  test("places the four selected projects in the required order and links their case studies", () => {
    const { container } = render(<PortfolioHome />);
    const items = Array.from(container.querySelectorAll<HTMLElement>("[data-project-slug]"));
    expect(items.map((item) => item.dataset.projectSlug)).toEqual([
      "polling-app", "maarifa", "skillup", "nail-it",
    ]);
    items.forEach((item) => {
      expect(within(item).getByRole("link", { name: "Case study" })).toHaveAttribute(
        "href",
        `/projects/${item.dataset.projectSlug}`,
      );
      expect(within(item).getByRole("link", { name: "Live app" })).toHaveAttribute("target", "_blank");
      expect(within(item).getByRole("link", { name: item.dataset.projectSlug === "skillup" ? "Related repository" : "Source" })).toHaveAttribute("target", "_blank");
      const images = within(item).queryAllByRole("img");
      expect(images).toHaveLength(1);
      images.forEach((image) => {
        expect(image).toHaveAttribute("alt");
        expect(image.getAttribute("alt")?.length).toBeGreaterThan(20);
        expect(image).toHaveAttribute("loading", "lazy");
      });
    });
    expect(container.querySelectorAll('.workRow[data-project-slug="skillup"] .teamProjectLabel')).toHaveLength(1);
    expect(container.querySelectorAll('.workRow[data-project-slug="nail-it"] .teamProjectLabel')).toHaveLength(1);
    expect(container.querySelector('.workRow[data-project-slug="skillup"] .teamProjectLabel')).toHaveTextContent("Team project");
    expect(container.querySelector('.workRow[data-project-slug="skillup"] .teamProjectLabel')).not.toHaveTextContent("Njenga Mwangi");
    expect(container.querySelector('.workRow[data-project-slug="skillup"] .deploymentNote')).toHaveTextContent("not confirmed as this deployment's source");
    expect(container.querySelectorAll('.workRow[data-project-slug="polling-app"] .teamProjectLabel')).toHaveLength(0);
    expect(screen.getByRole("link", { name: "Browse all projects" })).toHaveAttribute("href", "/projects");
  });

  test("keeps portrait and workspace photography in the story section with optimized images", () => {
    const { container } = render(<PortfolioHome />);
    const about = container.querySelector("#about");
    const portrait = within(about as HTMLElement).getByRole("img", { name: profile.name });
    expect(portrait.getAttribute("src")).toContain(encodeURIComponent("/images/brian-bett-profile.png"));
    const workspace = within(about as HTMLElement).getByRole("img", { name: "Brian working at a desk with several laptops and a terminal open." });
    expect(workspace.getAttribute("src")).toContain(encodeURIComponent("/images/brian-bett-at-work.jpeg"));
    expect(workspace).toHaveAttribute("width", "1448");
    expect(workspace).not.toHaveAttribute("unoptimized");
    expect(within(about as HTMLElement).getByText("Understand the work.")).toBeInTheDocument();
    expect(within(about as HTMLElement).getByText("Verify what ships.")).toBeInTheDocument();
    expect(within(about as HTMLElement).getByText("Own the outcome.")).toBeInTheDocument();
  });

  test("lists supported integrations and publishes three writing rows", () => {
    const { container } = render(
      <PortfolioHome posts={[
        { slug: "one", title: "One", description: "First note.", date: "2026-01-01", tags: [], draft: false, readingTime: 4, toc: [] },
        { slug: "two", title: "Two", description: "Second note.", date: "2026-02-01", tags: [], draft: false, readingTime: 5, toc: [] },
        { slug: "three", title: "Three", description: "Third note.", date: "2026-03-01", tags: [], draft: false, readingTime: 6, toc: [] },
        { slug: "four", title: "Four", description: "Fourth note.", date: "2026-04-01", tags: [], draft: false, readingTime: 7, toc: [] },
      ]} />,
    );
    expect(container.querySelectorAll("#writing article")).toHaveLength(3);
    expect(container.querySelectorAll("#toolbox .toolButton").length).toBeGreaterThan(0);
    expect(container.querySelectorAll("#toolbox .toolStatic").length).toBe(0);
    profile.connectedPlatforms.forEach((platform) => expect(container.querySelector("#toolbox")?.textContent).toContain(platform.name));
    const integrationCards = Array.from(container.querySelectorAll<HTMLElement>("[data-integration-name]"));
    expect(integrationCards).toHaveLength(8);
    profile.connectedPlatforms.forEach((platform) => {
      const card = integrationCards.find((entry) => entry.dataset.integrationName === platform.name);
      expect(card).toBeDefined();
      expect(card).toHaveTextContent(platform.detail);
      expect(card).toHaveTextContent(platform.category);
      if (platform.context) expect(card).toHaveTextContent(platform.context);
      expect(card?.querySelector("img")?.getAttribute("src")?.replaceAll("%2F", "/")).toContain(platform.logo ?? "");
    });
    expect(container.querySelector("#integrations")).toHaveTextContent("no partnership or endorsement is implied");
    expect(profile.connectedPlatforms.map((platform) => platform.name)).not.toContain("WhatsApp");
  });

  test("links each visible writing row to its article", () => {
    render(<PortfolioHome posts={[
      { slug: "one", title: "One", description: "First note.", date: "2026-01-01", tags: [], draft: false, readingTime: 4, toc: [] },
      { slug: "two", title: "Two", description: "Second note.", date: "2026-02-01", tags: [], draft: false, readingTime: 5, toc: [] },
      { slug: "three", title: "Three", description: "Third note.", date: "2026-03-01", tags: [], draft: false, readingTime: 6, toc: [] },
    ]} />);
    expect(screen.getByRole("link", { name: "One" })).toHaveAttribute("href", "/blog/one");
    expect(screen.getByRole("link", { name: "Two" })).toHaveAttribute("href", "/blog/two");
    expect(screen.getByRole("link", { name: "Three" })).toHaveAttribute("href", "/blog/three");
    expect(screen.getByRole("link", { name: "Browse all writing" })).toHaveAttribute("href", "/blog");
  });

  test("connects each tool only to public projects that record it in their stack", () => {
    const { container } = render(<PortfolioHome />);
    const getToolRelationship = (name: string) => Array.from(container.querySelectorAll(".toolButton"))
      .find((summary) => summary.textContent?.includes(name))?.closest("details");
    const relationship = getToolRelationship("Next.js");
    expect(relationship).not.toBeNull();
    (relationship as HTMLDetailsElement).open = true;
    expect(within(relationship as HTMLElement).getByRole("link", { name: "Polling App" })).toHaveAttribute("href", "/projects/polling-app");
    expect(within(relationship as HTMLElement).getByRole("link", { name: "SkillUp" })).toHaveAttribute("href", "/projects/skillup");
    expect(within(relationship as HTMLElement).getByRole("link", { name: "Developer Portfolio" })).toHaveAttribute("href", "/projects/developer-portfolio");

    const react = getToolRelationship("React");
    expect(react).not.toBeNull();
    (react as HTMLDetailsElement).open = true;
    expect(within(react as HTMLElement).queryByRole("link", { name: "SkillUp" })).not.toBeInTheDocument();
    expect(within(react as HTMLElement).getByRole("link", { name: "Developer Portfolio" })).toHaveAttribute("href", "/projects/developer-portfolio");
    expect(container.querySelectorAll('.workRow[data-project-slug="simple-shell"]')).toHaveLength(0);
    expect(container.querySelectorAll('.workRow[data-project-slug="portfolio"]')).toHaveLength(0);
  });

  test("links the C tool to its documented Simple Shell case study", () => {
    const { container } = render(<PortfolioHome />);
    const languages = container.querySelector("#toolbox details");
    expect(languages).not.toBeNull();
    (languages as HTMLDetailsElement).open = true;
    const c = Array.from(container.querySelectorAll("#toolbox .toolButton"))
      .find((summary) => summary.textContent?.trim() === "C")?.closest("details");
    expect(c).not.toBeNull();
    (c as HTMLDetailsElement).open = true;
    expect(within(c as HTMLElement).getByRole("navigation", { name: "Documented work using C" })).toBeInTheDocument();
    expect(within(c as HTMLElement).getByRole("link", { name: "Simple Shell" })).toHaveAttribute("href", "/projects/simple-shell");
  });

  test("connects role tools to only the matching experience entries", () => {
    const { container } = render(<PortfolioHome />);
    const getToolRelationship = (name: string) => Array.from(container.querySelectorAll(".toolButton"))
      .find((summary) => summary.textContent?.includes(name))?.closest("details");
    const springBoot = getToolRelationship("Spring Boot");
    expect(springBoot).not.toBeNull();
    (springBoot as HTMLDetailsElement).open = true;
    expect(within(springBoot as HTMLElement).queryByRole("link", { name: "Software Engineer · Ikonex Systems" })).not.toBeInTheDocument();
    expect(within(springBoot as HTMLElement).getByRole("link", { name: "Software Engineer (Contract & Consulting) · Upwork · Self-employed" })).toHaveAttribute(
      "href",
      "/#experience-upwork",
    );
    const googleIntegration = container.querySelector('[data-integration-name="Google OAuth"] .integrationContext');
    expect(googleIntegration).toHaveAttribute("href", "/projects/maarifa");
    expect(container.querySelector("#experience-ikonex-systems")).toHaveTextContent("Ikonex Systems");
  });

  test("renders a keyboard-operable backend request simulation and contact paths", () => {
    const { container } = render(<PortfolioHome />);

    expect(container.querySelector("#top img[src*='brian-bett-profile']")).toBeInTheDocument();
    const socialNav = screen.getByRole("navigation", { name: "Professional profiles" });
    const socialLinks = within(socialNav);
    expect(socialLinks.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", profile.github);
    expect(socialLinks.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", profile.linkedin);
    expect(socialNav.querySelectorAll("img[alt='']")).toHaveLength(2);
    expect(screen.getByRole("heading", { name: "A request, from client to response." })).toBeInTheDocument();
    expect(screen.getByText("No company system, client data, or live endpoint is used.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send request" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Send duplicate" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cause timeout" })).toBeInTheDocument();
    ["Client", "API", "Authentication", "Database", "Background job", "Response"].forEach((label) => {
      expect(screen.getByRole("button", { name: new RegExp(label) })).toBeInTheDocument();
    });
    expect(screen.getByRole("list", { name: "Simulation event log" })).toHaveAttribute("aria-live", "polite");
    expect(screen.getAllByRole("link", { name: "Email me" })).toHaveLength(2);
    screen.getAllByRole("link", { name: "Email me" }).forEach((link) => expect(link).toHaveAttribute("href", `mailto:${profile.email}`));
    expect(screen.getByRole("link", { name: "Contact form" })).toHaveAttribute("href", "/contact");
    expect(container.querySelectorAll("#top .actions .ui-button")).toHaveLength(2);
  });
});
