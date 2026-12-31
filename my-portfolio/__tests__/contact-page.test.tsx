import { render, screen } from "@testing-library/react";
import ContactPage from "../app/contact/page";
import { profile } from "../src/content/profile";

describe("contact page", () => {
  test("uses a concise introduction and keeps the contact form available", () => {
    render(<ContactPage />);

    expect(screen.getByText("Use the form or email me directly.")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Email" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Notes" })).toBeInTheDocument();
  });

  test("keeps direct email, phone, and profile links accurate", () => {
    render(<ContactPage />);

    expect(screen.getByRole("link", { name: "Open in mail app" })).toHaveAttribute("href", `mailto:${profile.email}`);
    expect(screen.getByRole("link", { name: profile.phone })).toHaveAttribute("href", `tel:${profile.phone.replaceAll(" ", "")}`);
    expect(screen.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", profile.github);
    expect(screen.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", profile.linkedin);
    expect(screen.getByRole("link", { name: "GitHub" }).querySelector("img")).toHaveAttribute("src", "/icons/github.svg");
    expect(screen.getByRole("link", { name: "LinkedIn" }).querySelector("img")).toHaveAttribute("src", expect.stringContaining(encodeURIComponent("/icons/linkedin-in-white.png")));
    expect(screen.getByText(profile.location)).toBeInTheDocument();
  });
});
