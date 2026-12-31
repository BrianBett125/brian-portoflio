import { render, screen } from "@testing-library/react";
import GitHubActivity from "../components/GitHubActivity";
import { profile } from "../src/content/profile";

describe("github activity widget", () => {
  test("renders public repository details when data is provided", () => {
    render(
      <GitHubActivity
        repos={[
          {
            name: "Maarifa",
            description: "AI-powered learning platform.",
            url: "https://github.com/BrianBett125/Maarifa",
            language: "Python",
            stars: 3,
            updatedAt: "2026-12-20T00:00:00Z",
          },
        ]}
      />
    );

    expect(screen.getByRole("link", { name: /Maarifa/i })).toHaveAttribute(
      "href",
      "https://github.com/BrianBett125/Maarifa"
    );
    expect(screen.getByText("Python")).toBeInTheDocument();
    expect(screen.getByText("3 stars")).toBeInTheDocument();
    expect(screen.getByText("Updated Dec 20, 2026")).toBeInTheDocument();
  });

  test("renders an honest fallback when repository data is unavailable", () => {
    render(<GitHubActivity repos={[]} />);

    expect(screen.getByRole("status")).toHaveTextContent(/temporarily unavailable/i);
    expect(screen.getByRole("link", { name: /github\.com\/BrianBett125/i })).toHaveAttribute(
      "href",
      profile.github
    );
  });
});
