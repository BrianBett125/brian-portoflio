import { fireEvent, render, screen } from "@testing-library/react";
import CommandPalette from "../components/CommandPalette";

const mockPush = jest.fn();

jest.mock("next/navigation", () => ({ useRouter: () => ({ push: mockPush }) }));

describe("command palette", () => {
  beforeAll(() => {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: () => undefined,
        removeListener: () => undefined,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        dispatchEvent: () => false,
      }),
    });
  });

  beforeEach(() => mockPush.mockClear());

  test("opens with Ctrl+K, filters commands, and navigates by keyboard", () => {
    render(<CommandPalette />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    expect(screen.getByRole("dialog", { name: "Portfolio commands" })).toBeInTheDocument();

    const search = screen.getByRole("combobox", { name: "Search pages and actions" });
    fireEvent.change(search, { target: { value: "projects" } });
    fireEvent.keyDown(search, { key: "Enter" });

    expect(mockPush).toHaveBeenCalledWith("/projects");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  test("closes with Escape", () => {
    render(<CommandPalette />);
    fireEvent.keyDown(window, { key: "k", metaKey: true });
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  test("opens immediately when loaded by the global lazy trigger", () => {
    render(<CommandPalette initialOpen />);
    expect(screen.getByRole("dialog", { name: "Portfolio commands" })).toBeInTheDocument();
  });

  test("searches project and article content", () => {
    render(<CommandPalette searchEntries={[
      { label: "Maarifa", href: "/projects/maarifa", keywords: "Django study notes", type: "Project" },
      { label: "AI Will Not Kill Work. It Will Expose Weak Work.", href: "/blog/ai-will-not-kill-work-it-will-expose-weak-work", keywords: "AI systems quality", type: "Article" },
    ]} />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const search = screen.getByRole("combobox", { name: "Search pages and actions" });
    fireEvent.change(search, { target: { value: "AI" } });
    expect(screen.getByRole("option", { name: /AI Will Not Kill Work.*Article/i })).toBeInTheDocument();
    fireEvent.change(search, { target: { value: "Django" } });

    expect(screen.getByRole("option", { name: /Maarifa.*Project/i })).toBeInTheDocument();
    fireEvent.keyDown(search, { key: "Enter" });
    expect(mockPush).toHaveBeenCalledWith("/projects/maarifa");
  });

  test("exposes the search field as a combobox connected to the command list", () => {
    render(<CommandPalette initialOpen />);
    const combobox = screen.getByRole("combobox", { name: "Search pages and actions" });
    const listbox = screen.getByRole("listbox", { name: "Commands" });

    expect(combobox).toHaveAttribute("aria-controls", listbox.id);
    expect(combobox).toHaveAttribute("aria-expanded", "true");
    expect(combobox).toHaveAttribute("aria-haspopup", "listbox");
    expect(combobox).toHaveAttribute("aria-activedescendant", "command-option-0");
  });
});
