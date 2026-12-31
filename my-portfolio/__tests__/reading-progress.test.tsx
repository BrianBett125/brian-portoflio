import { act, fireEvent, render, screen } from "@testing-library/react";
import ReadingProgress from "../components/ReadingProgress";

describe("reading progress indicator", () => {
  test("tracks scroll ratio as an accessible progressbar", () => {
    Object.defineProperty(document.documentElement, "scrollHeight", { value: 2000, configurable: true });
    Object.defineProperty(window, "innerHeight", { value: 1000, configurable: true });
    Object.defineProperty(window, "scrollY", { value: 0, configurable: true, writable: true });

    render(<ReadingProgress />);
    const bar = screen.getByRole("progressbar", { name: "Reading progress" });
    expect(bar).toHaveAttribute("aria-valuenow", "0");

    act(() => {
      window.scrollY = 500;
      fireEvent.scroll(window);
    });
    expect(bar).toHaveAttribute("aria-valuenow", "50");

    act(() => {
      window.scrollY = 1200;
      fireEvent.scroll(window);
    });
    expect(bar).toHaveAttribute("aria-valuenow", "100");
  });
});
