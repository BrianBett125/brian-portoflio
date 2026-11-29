import { fireEvent, render, screen, within } from "@testing-library/react";
import Navbar from "../components/Navbar";
import { ThemeProvider } from "../components/ThemeProvider";

jest.mock("next/navigation", () => ({ usePathname: () => "/" }));
jest.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  motion: {
    header: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => <header {...props}>{children}</header>,
    button: ({ children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => <button {...props}>{children}</button>,
    nav: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => <nav {...props}>{children}</nav>,
  },
}));

describe("mobile navigation", () => {
  beforeAll(() => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: () => ({
        matches: false,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      }),
    });
  });

  test("closes the drawer before opening command search", () => {
    const onOpenSearch = jest.fn();
    window.addEventListener("open-command-palette", onOpenSearch);
    render(<ThemeProvider><Navbar /></ThemeProvider>);

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const menu = screen.getByRole("navigation", { name: /menu/i });
    expect(menu).toBeInTheDocument();
    fireEvent.click(within(menu).getByRole("button", { name: "Open command palette" }));

    expect(onOpenSearch).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("navigation", { name: /menu/i })).not.toBeInTheDocument();
    window.removeEventListener("open-command-palette", onOpenSearch);
  });
});
