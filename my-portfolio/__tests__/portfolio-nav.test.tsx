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
        <section id="work-with-me" />
        <section id="story" />
        <section id="experience" />
      </>
    );

    const workLink = screen.getByRole("link", { name: "Work With Me" });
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
        <section id="work-with-me" />
        <section id="story" />
        <section id="experience" />
      </>
    );

    act(() => {
      intersectionCallback?.([
        { target: document.getElementById("work-with-me")!, isIntersecting: false, intersectionRatio: 0 } as unknown as IntersectionObserverEntry,
        { target: document.getElementById("experience")!, isIntersecting: true, intersectionRatio: 0.85 } as unknown as IntersectionObserverEntry,
      ], {} as IntersectionObserver);
    });

    expect(screen.getByRole("link", { name: "Experience" })).toHaveAttribute("aria-current", "location");
    expect(screen.getByRole("link", { name: "Work With Me" })).not.toHaveAttribute("aria-current", "location");
  });

  test("does not mark homepage sections while browsing another route", () => {
    mockUsePathname.mockReturnValue("/projects");

    render(<PortfolioNav />);

    expect(screen.getAllByRole("link").every((link) => !link.hasAttribute("aria-current"))).toBe(true);
  });

  test("makes the project index and contact form reachable from the primary navigation", () => {
    render(<PortfolioNav />);

    expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects");
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
  });
});
