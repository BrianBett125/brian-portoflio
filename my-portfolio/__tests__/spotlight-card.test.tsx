import { fireEvent, render, screen } from "@testing-library/react";
import SpotlightCard from "../components/SpotlightCard";

describe("spotlight card", () => {
  const originalRaf = window.requestAnimationFrame;
  const originalCancel = window.cancelAnimationFrame;

  beforeEach(() => {
    window.requestAnimationFrame = (cb: FrameRequestCallback) => {
      cb(0);
      return 1;
    };
    window.cancelAnimationFrame = jest.fn();
  });

  afterEach(() => {
    window.requestAnimationFrame = originalRaf;
    window.cancelAnimationFrame = originalCancel;
  });

  test("updates CSS spotlight coordinates on pointer move", () => {
    render(
      <SpotlightCard data-testid="card">
        <span>Content</span>
      </SpotlightCard>,
    );
    const card = screen.getByTestId("card");
    jest.spyOn(card, "getBoundingClientRect").mockReturnValue({
      left: 10,
      top: 20,
      width: 200,
      height: 100,
      right: 210,
      bottom: 120,
      x: 10,
      y: 20,
      toJSON: () => {},
    });

    fireEvent(
      card,
      Object.assign(new MouseEvent("pointermove", { bubbles: true, clientX: 60, clientY: 50 }), {
        pointerType: "mouse",
      }),
    );

    expect(card).toHaveClass("spotlight-card");
    expect(card.style.getPropertyValue("--mx")).toBe("50px");
    expect(card.style.getPropertyValue("--my")).toBe("30px");
  });
});
