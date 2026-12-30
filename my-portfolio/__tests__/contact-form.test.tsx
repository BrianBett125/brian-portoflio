import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import ContactForm from "../components/ContactForm";

const originalFetch = global.fetch;
const fetchMock = jest.fn();

beforeAll(() => {
  global.fetch = fetchMock as typeof fetch;
});

afterAll(() => {
  global.fetch = originalFetch;
});

beforeEach(() => fetchMock.mockReset());

async function fillAndSubmit() {
  fireEvent.change(screen.getByRole("textbox", { name: "Email" }), { target: { value: "brian@example.com" } });
  fireEvent.change(screen.getByRole("textbox", { name: "Notes" }), { target: { value: "Please contact me about a software project." } });
  const form = screen.getByRole("button", { name: "Send" }).closest("form");
  if (!form) throw new Error("Contact form was not rendered");
  await act(async () => {
    fireEvent.submit(form);
    await Promise.resolve();
  });
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
}

describe("contact form delivery signal", () => {
  test("moves to the delivered state only after the API confirms success", async () => {
    let resolveResponse: ((response: Response) => void) | undefined;
    fetchMock.mockImplementation(() => new Promise<Response>((resolve) => { resolveResponse = resolve; }));
    render(<ContactForm />);

    await fillAndSubmit();
    expect(screen.getByRole("status")).toHaveTextContent("Sending your message");
    expect(document.querySelector('[data-status="loading"]')).toBeInTheDocument();

    await act(async () => {
      resolveResponse?.({ ok: true, json: async () => ({ message: "Message sent successfully!" }) } as Response);
      await Promise.resolve();
    });
    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("Message sent to brianbett756@gmail.com."));
    expect(document.querySelector('[data-status="success"][data-delivery="direct"]')).toBeInTheDocument();
  });

  test("stops the packet and announces the real network error", async () => {
    fetchMock.mockRejectedValue(new Error("offline"));
    render(<ContactForm />);

    await fillAndSubmit();
    expect(await screen.findByRole("alert")).toHaveTextContent("offline");
    expect(document.querySelector('[data-status="error"]')).toBeInTheDocument();
  });
});
