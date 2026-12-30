import { render, screen } from "@testing-library/react";
import ContactPage from "../app/contact/page";

describe("contact page", () => {
  test("uses a concise introduction and keeps the contact form available", () => {
    render(<ContactPage />);

    expect(screen.getByText("Use the form or email me directly.")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Email" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Notes" })).toBeInTheDocument();
  });
});
