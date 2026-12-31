import { act, fireEvent, render, screen } from "@testing-library/react";
import PortfolioNav from "../components/PortfolioNav";

const mockUsePathname = jest.fn(() => "/");

jest.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname(),
}));

describe("portfolio section navigation", () => {
  const originalIntersectionObserver = global.IntersectionObserver;

  afterEach(() => {
    global.IntersectionObserver = originalIntersectionObserver;
    mockUsePathname.mockReturnValue("/");
  });

  test("shows the selected section and updates on navigation clicks", () => {
    render(
      <>
        <PortfolioNav />
        <section id="work" />
        <section id="experience" />
        <section id="education" />
        <section id="about" />
        <section id="writing" />
        <section id="contact" />
      </>
    );

    const workLink = screen.getByRole("link", { name: "Work" });
    const experienceLink = screen.getByRole("link", { name: "Experience" });
    expect(workLink).toHaveAttribute("aria-current", "location");

    fireEvent.click(experienceLink);

    expect(experienceLink).toHaveAttribute("aria-current", "location");
    expect(workLink).not.toHaveAttribute("aria-current", "location");
  });

  test("tracks the section entering the navigation focus band", () => {
    let intersectionCallback: IntersectionObserverCallback | undefined;
    class ObserverMock {
      constructor(callback: IntersectionObserverCallback) {
        intersectionCallback = callback;
      }
      observe() {}
      disconnect() {}
      unobserve() {}
      takeRecords() { return []; }
      root = null;
      rootMargin = "";
      thresholds = [];
    }
    global.IntersectionObserver = ObserverMock as unknown as typeof IntersectionObserver;

    render(
      <>
        <PortfolioNav />
        <section id="work" />
        <section id="experience" />
        <section id="education" />
        <section id="about" />
        <section id="writing" />
        <section id="contact" />
      </>
    );

    act(() => {
      intersectionCallback?.([
        { target: document.getElementById("work")!, isIntersecting: false, intersectionRatio: 0 } as unknown as IntersectionObserverEntry,
        { target: document.getElementById("experience")!, isIntersecting: true, intersectionRatio: 0.85 } as unknown as IntersectionObserverEntry,
      ], {} as IntersectionObserver);
    });

    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute("aria-current", "location");
    expect(screen.getByRole("link", { name: "Work" })).not.toHaveAttribute("aria-current", "location");
  });

  test("does not mark homepage sections while browsing another route", () => {
    mockUsePathname.mockReturnValue("/projects");

    render(<PortfolioNav />);

    expect(screen.getAllByRole("link").every((link) => !link.hasAttribute("aria-current"))).toBe(true);
  });

  test("marks Contact as active when scrolled to the bottom of the page", () => {
    const origScrollHeight = Object.getOwnPropertyDescriptor(document.documentElement, "scrollHeight");
    const origInnerHeight = Object.getOwnPropertyDescriptor(window, "innerHeight");
    const origScrollY = Object.getOwnPropertyDescriptor(window, "scrollY");

    Object.defineProperty(document.documentElement, "scrollHeight", { configurable: true, value: 3000 });
    Object.defineProperty(window, "innerHeight", { configurable: true, value: 800 });
    Object.defineProperty(window, "scrollY", { configurable: true, value: 2200 });

    try {
      render(
        <>
          <PortfolioNav />
          <section id="work" />
          <section id="experience" />
          <section id="about" />
          <section id="writing" />
          <section id="contact" />
        </>,
      );

      act(() => {
        window.dispatchEvent(new Event("scroll"));
      });

      expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("aria-current", "location");
    } finally {
      if (origScrollHeight) Object.defineProperty(document.documentElement, "scrollHeight", origScrollHeight);
      if (origInnerHeight) Object.defineProperty(window, "innerHeight", origInnerHeight);
      if (origScrollY) Object.defineProperty(window, "scrollY", origScrollY);
    }
  });

  test("exposes home sections and a visible command palette button", () => {
    render(<PortfolioNav />);

    expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute("href", "/#work");
    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute("href", "/#experience");
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "/#about");
    expect(screen.getByRole("link", { name: "Writing" })).toHaveAttribute("href", "/#writing");
    expect(screen.getByRole("button", { name: "Open command palette, Command K" })).toHaveTextContent("⌘K");
    expect(screen.getAllByRole("navigation", { name: "Primary" })[0].querySelectorAll("a")).toHaveLength(5);
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/BrianBett125");
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", "https://linkedin.com/in/brian-bett-kipkoech");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveClass("contactCta");
  });

  test("opens the existing command palette from its visible button", () => {
    const open = jest.fn();
    window.addEventListener("open-command-palette", open);
    render(<PortfolioNav />);
    screen.getByRole("button", { name: "Open command palette, Command K" }).click();
    expect(open).toHaveBeenCalledTimes(1);
    window.removeEventListener("open-command-palette", open);
  });

  test("opens and closes the mobile navigation with an accessible menu button", () => {
    render(<PortfolioNav />);

    const menu = screen.getByRole("button", { name: "Open menu" });
    expect(menu).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(menu);
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(screen.getByRole("navigation", { name: "Primary" }), { key: "Escape" });
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus();
  });

  test("closes the mobile menu when the route changes", () => {
    const { rerender } = render(<PortfolioNav />);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");

    mockUsePathname.mockReturnValue("/contact");
    rerender(<PortfolioNav />);

    expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  });
});
