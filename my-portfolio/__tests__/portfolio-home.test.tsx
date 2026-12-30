import { render, screen } from "@testing-library/react";
import PortfolioHome from "../components/PortfolioHome";
import { profile } from "../src/content/profile";

describe("resume portfolio home", () => {
  test("renders the primary sections and resume-derived experience", () => {
    render(<PortfolioHome />);

    expect(screen.getByRole("heading", { level: 1, name: /software that keeps work moving/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Where I've contributed." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tools for the whole software lifecycle." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Things I've built." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Internet Billing System" })).toBeInTheDocument();
    expect(screen.getByText("modules covered by UAT")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Let's make important work run better." })).toBeInTheDocument();
    expect(screen.getByText(/Ikonex Systems/)).toBeInTheDocument();
    expect(screen.getByText(/Genuity Communication Technology/)).toBeInTheDocument();
    expect(screen.getByText(/Jeenie Data Services/)).toBeInTheDocument();
  });

  test("links every listed certification and keeps the resume download feature absent", () => {
    const { container } = render(<PortfolioHome />);
    const credentialLinks = screen.getAllByRole("link", { name: /Credential details:/i });

    expect(credentialLinks).toHaveLength(profile.certifications.length);
    expect(credentialLinks.map((link) => link.getAttribute("href"))).toEqual(
      profile.certifications.map((item) => item.url)
    );
    expect(container.querySelector('a[download]')).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(/download (cv|resume)|diploma/i);
  });

  test("provides real project and section navigation links", () => {
    const { container } = render(<PortfolioHome />);
    const requiredSections = [
      "top",
      "work-with-me",
      "story",
      "experience",
      "skills",
      "capabilities",
      "work",
      "approach",
      "beyond-code",
      "education",
      "writing",
      "contact",
    ];

    requiredSections.forEach((sectionId) => {
      expect(container.querySelector(`#${sectionId}`)).toBeInTheDocument();
    });
    expect(screen.getAllByRole("link", { name: "View source on GitHub" })).toHaveLength(6);
    expect(screen.getAllByRole("link", { name: "Visit live app" })).toHaveLength(5);
    expect(screen.getByRole("link", { name: "Email Brian" })).toHaveAttribute(
      "href",
      `mailto:${profile.email}`
    );
    expect(screen.getByRole("link", { name: "Open contact form" })).toHaveAttribute("href", "/contact");
  });

  test("shows the supplied workspace photo framed like the hero portrait with responsive sizing", () => {
    render(<PortfolioHome />);

    const photo = screen.getByRole("img", {
      name: "Brian working at a desk with several laptops and a terminal open.",
    });
    expect(photo.getAttribute("src")).toContain(encodeURIComponent("/images/brian-bett-at-work.jpeg"));
    expect(photo).toHaveAttribute("width", "1448");
    expect(photo).toHaveAttribute("height", "1086");
    expect(photo).toHaveAttribute("sizes", "(min-width: 470px) 430px, calc(100vw - 2.5rem)");

    // The photo keeps the hero portrait's dimensions and styling: the frame owns the
    // aspect ratio, rounded corners, border and shadow, and the caption sits outside it.
    const frame = photo.closest(".story-image-frame");
    expect(frame).not.toBeNull();
    expect(frame?.parentElement).toHaveClass("story-image");
    expect(frame?.nextElementSibling?.tagName).toBe("FIGCAPTION");
  });

  test("presents the three selected education records with the CV's results", () => {
    render(<PortfolioHome />);

    expect(screen.getByRole("heading", { name: "Learning, on record." })).toBeInTheDocument();
    expect(screen.getByText("ALX · AI for Developers II")).toBeInTheDocument();
    expect(screen.getByText("Stanford University School of Medicine")).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 3, name: "Holberton School of Computer Science · ALX" })).toHaveLength(1);
    expect(screen.getByText("Excellent · 95/100")).toBeInTheDocument();
    expect(screen.getByText("Distinction")).toBeInTheDocument();
    expect(screen.getByText("Distinction · 88.41/100")).toBeInTheDocument();
    expect(screen.getByText(/AI-native workflows in code generation/)).toBeInTheDocument();
    expect(screen.getByText(/multi-omics/)).toBeInTheDocument();
    expect(screen.getByText(/REST APIs, databases, and architecture/)).toBeInTheDocument();
    expect(screen.queryByText(/Bureti|KCPE|KCSE|diploma/i)).not.toBeInTheDocument();
  });

  test("reflects the supplied CV's project details", () => {
    const { container } = render(<PortfolioHome />);

    [
      "HMAC-signed voter cookies",
      "CSV reports",
      "ALX team capstone",
    ].forEach((detail) => expect(container).toHaveTextContent(detail));
    expect(container).toHaveTextContent("95% test-coverage floor across the learning platform");
    expect(container).not.toHaveTextContent("Offline ready");
  });

  test("renders the interactive payment trace with keyboard-operable scenarios", () => {
    render(<PortfolioHome />);

    expect(screen.getByRole("heading", { name: "Follow a purchase to network access." })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Payment simulation scenarios" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Run payment" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Duplicate callback" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Payment timeout" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /M-Pesa STK push/ })).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Simulation event log" })).toHaveAttribute("aria-live", "polite");
  });

  test("shows every application pinned on the GitHub profile with its repository link", () => {
    const { container } = render(<PortfolioHome />);

    const pinned = [
      ["Polling App", "https://github.com/BrianBett125/Polling-App"],
      ["SkillUp", "https://github.com/BrianBett125/skillup"],
      ["Nail It", "https://github.com/BrianBett125/Nail_It"],
      ["Maarifa", "https://github.com/BrianBett125/Maarifa"],
      ["Developer Portfolio", "https://github.com/BrianBett125/brian-portoflio"],
      ["Simple Shell", "https://github.com/BrianBett125/simple_shell"],
    ];

    expect(container.querySelectorAll(".project-card")).toHaveLength(pinned.length);
    expect(container.querySelectorAll(".project-card-featured")).toHaveLength(3);
    expect(container.querySelectorAll(".project-card-more")).toHaveLength(3);
    expect(container.querySelectorAll(".project-preview")).toHaveLength(3);
    expect(container.querySelectorAll(".preview-window-bar b")).toHaveLength(3);
    expect(container.querySelectorAll(".preview-window-bar b")[0]).toHaveTextContent("ILLUSTRATIVE FLOW STUDY");
    pinned.forEach(([title, href]) => {
      const heading = screen.getByRole("heading", { level: 3, name: title });
      const card = heading.closest(".project-card");
      expect(card).not.toBeNull();
      expect(card?.querySelector(`a[href="${href}"]`)).not.toBeNull();
    });

    [
      "https://polling-app-green.vercel.app",
      "https://skillup-zeta.vercel.app",
      "https://maarifa-virid.vercel.app",
      "https://nail-it-iota.vercel.app",
      "https://brian-portoflio.vercel.app",
    ].forEach((href) => {
      expect(container.querySelector(`a[href="${href}"]`)).toHaveAttribute("target", "_blank");
    });
  });

  test("shows connected platforms and links published writing", () => {
    const { container } = render(
      <PortfolioHome
        posts={[
          {
            slug: "the-ai-native-engineer-is-a-systems-thinker",
            title: "The AI-Native Engineer Is A Systems Thinker",
            description: "Architecture, constraints, and ownership still matter.",
            date: "2026-06-12",
            tags: ["AI", "Systems"],
            draft: false,
            readingTime: 5,
            toc: [],
          },
        ]}
      />
    );

    expect(screen.getByText("Integrations delivered")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /platforms i've connected/i })
    ).toBeInTheDocument();
    expect(
      Array.from(container.querySelectorAll(".platform-name")).map((el) => el.textContent)
    ).toEqual(profile.connectedPlatforms.map((platform) => platform.name));
    expect(
      Array.from(container.querySelectorAll(".platform-detail")).map((el) => el.textContent)
    ).toEqual(profile.connectedPlatforms.map((platform) => platform.detail));
    expect(screen.getByRole("link", { name: "The AI-Native Engineer Is A Systems Thinker" })).toHaveAttribute(
      "href",
      "/blog/the-ai-native-engineer-is-a-systems-thinker"
    );
    expect(screen.getByRole("link", { name: "Browse all writing" })).toHaveAttribute("href", "/blog");
  });

  test("opens every certificate and platform through the expected destination", () => {
    const { container } = render(<PortfolioHome />);
    const credentialLinks = screen.getAllByRole("link", { name: /Credential details:/i });

    expect(credentialLinks).toHaveLength(profile.certifications.length);
    credentialLinks.forEach((link, index) => {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toMatch(/noopener|noreferrer/);
      expect(link).toHaveAttribute("href", profile.certifications[index].url);
    });
    profile.certifications.forEach((certification) => {
      expect(container.textContent).toContain(certification.issuer);
    });
    expect(container.querySelectorAll(".platform-card")).toHaveLength(profile.connectedPlatforms.length);
  });
});
