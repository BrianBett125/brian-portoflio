import { act, fireEvent, render, screen } from "@testing-library/react";
import ContactForm from "../components/ContactForm";
import ContactPage from "../app/contact/page";
import PortfolioFooter from "../components/PortfolioFooter";
import CommandPalette from "../components/CommandPalette";
import { openContactDraft } from "../lib/contact-mailto";

const mockPush = jest.fn();
const fetchMock = jest.fn();

jest.mock("next/navigation", () => ({ useRouter: () => ({ push: mockPush }) }));
jest.mock("../lib/contact-mailto", () => ({ openContactDraft: jest.fn() }));

const originalFetch = global.fetch;

beforeAll(() => {
  global.fetch = fetchMock as typeof fetch;
});

afterAll(() => {
  global.fetch = originalFetch;
});

beforeEach(() => {
  fetchMock.mockReset();
  mockPush.mockReset();
  jest.mocked(openContactDraft).mockReset();
});

describe("contact and navigation outcome evaluation", () => {
  test("tells visitors that mailto is an attempted handoff, not a sent message", async () => {
    fetchMock.mockResolvedValue({ ok: false, json: async () => ({ fallback: "mailto" }) } as Response);
    render(<ContactForm />);

    fireEvent.change(screen.getByRole("textbox", { name: "Email" }), { target: { value: "visitor@example.com" } });
    fireEvent.change(screen.getByRole("textbox", { name: "Notes" }), { target: { value: "Please contact me about a software project." } });
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Send" }));
      await Promise.resolve();
    });

    expect(await screen.findByRole("status")).toHaveTextContent("Opening your email app with a draft.");
    expect(screen.getByRole("status")).toHaveTextContent("If it does not open, email Brian directly.");
    expect(screen.queryByText("Message sent to brianbett756@gmail.com.")).not.toBeInTheDocument();
    expect(openContactDraft).toHaveBeenCalledTimes(1);
  });

  test("keeps direct contact actions and both footer navigation groups usable", () => {
    render(<><ContactPage /><PortfolioFooter /></>);

    expect(screen.getByRole("link", { name: "Open in mail app" })).toHaveAttribute("href", "mailto:brianbett756@gmail.com");
    expect(screen.getAllByRole("link", { name: "+254 728 085 834" }).every((link) => link.getAttribute("href") === "tel:+254728085834")).toBe(true);
    expect(screen.getByRole("navigation", { name: "Explore" })).toHaveAccessibleName("Explore");
    expect(screen.getByRole("navigation", { name: "Connect" })).toHaveAccessibleName("Connect");

    const renderedLinks = [...document.querySelectorAll("a")];
    expect(renderedLinks.length).toBeGreaterThan(10);
    expect(renderedLinks.every((link) => link.getAttribute("href") && link.getAttribute("href") !== "#")).toBe(true);
  });

  test("lets a keyboard visitor find Projects through the command list and activate it", () => {
    render(<CommandPalette />);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });

    const search = screen.getByRole("combobox", { name: "Search pages and actions" });
    expect(search).toHaveAttribute("aria-controls", screen.getByRole("listbox", { name: "Commands" }).id);
    fireEvent.change(search, { target: { value: "projects" } });
    fireEvent.keyDown(search, { key: "Enter" });

    expect(mockPush).toHaveBeenCalledWith("/projects");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
