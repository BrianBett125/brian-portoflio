import { fireEvent, render } from "@testing-library/react";
import MotionEffects from "../components/MotionEffects";

describe("site-wide motion effects", () => {
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    document.body.classList.remove("motion-enhanced");
    window.matchMedia = originalMatchMedia;
  });

  test("adds 3D pointer tilt to recognized surfaces and clears it on exit", () => {
    window.matchMedia = jest.fn().mockReturnValue({ matches: false }) as typeof window.matchMedia;
    const { container, unmount } = render(
      <>
        <MotionEffects />
        <article className="skill-card">Tilt target</article>
      </>
    );
    const surface = container.querySelector<HTMLElement>(".skill-card");
    expect(surface).not.toBeNull();
    expect(surface).toHaveAttribute("data-motion-card", "true");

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

    expect(surface!.style.getPropertyValue("--tilt-x")).toBe("1.75deg");
    expect(surface!.style.getPropertyValue("--tilt-y")).toBe("1.75deg");

    const pointerOut = new Event("pointerout", { bubbles: true });
    Object.defineProperty(pointerOut, "relatedTarget", { value: document.body });
    fireEvent(surface!, pointerOut);
    expect(surface!.style.getPropertyValue("--tilt-x")).toBe("");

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

    expect(container.querySelector(".skill-card")).not.toHaveAttribute("data-motion-card");
    expect(document.body).not.toHaveClass("motion-enhanced");
  });
});
