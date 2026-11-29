import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import BackToTop from "../components/BackToTop";

describe("BackToTop", () => {
  test("appears after scrolling and returns the reader to the page start", () => {
    Object.defineProperty(window, "scrollY", { configurable: true, value: 600 });
    const scrollTo = jest.fn();
    Object.defineProperty(window, "scrollTo", { configurable: true, value: scrollTo });

    render(<BackToTop />);
    fireEvent.scroll(window);
    fireEvent.click(screen.getByRole("button", { name: "Back to top" }));

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });
  });
});
