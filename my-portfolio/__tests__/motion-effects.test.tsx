import { fireEvent, render } from "@testing-library/react";
import MotionEffects from "../components/MotionEffects";

describe("site-wide motion effects", () => {
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    document.body.classList.remove("motion-enhanced");
    window.matchMedia = originalMatchMedia;
  });

  test("adds shallow 3D pointer tilt to shared surfaces and clears it on exit", () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: false }) as typeof window.matchMedia;
    const { container, unmount } = render(
      <>
        <MotionEffects />
        <article className="skill-card">Tilt target</article>
      </>
    );
    const surface = container.querySelector<HTMLElement>(".skill-card");
    expect(surface).not.toBeNull();
    expect(surface).toHaveAttribute("data-motion-surface", "true");
    expect(surface).toHaveAttribute("data-motion-state", "visible");

    surface!.getBoundingClientRect = () => ({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      right: 100,
      bottom: 100,
      width: 100,
      height: 100,
      toJSON: () => ({}),
    });

    const pointerMove = new Event("pointermove", { bubbles: true });
    Object.defineProperties(pointerMove, {
      pointerType: { value: "mouse" },
      clientX: { value: 75 },
      clientY: { value: 25 },
    });
    fireEvent(surface!, pointerMove);

    expect(surface!.style.getPropertyValue("--motion-tilt-x")).toBe("1.25deg");
    expect(surface!.style.getPropertyValue("--motion-tilt-y")).toBe("1.25deg");

    const pointerOut = new Event("pointerout", { bubbles: true });
    Object.defineProperty(pointerOut, "relatedTarget", { value: document.body });
    fireEvent(surface!, pointerOut);
    expect(surface!.style.getPropertyValue("--motion-tilt-x")).toBe("");

    unmount();
    expect(document.body).not.toHaveClass("motion-enhanced");
  });

  test("leaves surfaces static when reduced motion is requested", () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: true }) as typeof window.matchMedia;
    const { container } = render(
      <>
        <MotionEffects />
        <article className="skill-card">Static target</article>
      </>
    );

    expect(container.querySelector(".skill-card")).not.toHaveAttribute("data-motion-surface");
    expect(document.body).not.toHaveClass("motion-enhanced");
  });

  test("recognizes content surfaces used across project, writing, and contact routes", () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: false }) as typeof window.matchMedia;
    const { container } = render(
      <>
        <MotionEffects />
        <main>
          <section>
            <article className="rounded-2xl border bg-ui-surface/[0.05]">Project detail</article>
            <article className="rounded-2xl border bg-ui-surface/[0.05]">Writing detail</article>
            <div className="rounded-lg bg-card">Analytics panel</div>
          </section>
        </main>
      </>,
    );

    const surfaces = container.querySelectorAll("[data-motion-surface]");
    expect(surfaces).toHaveLength(3);
    expect(container.querySelector("main > section")).toHaveAttribute("data-motion-state", "visible");
  });
});
