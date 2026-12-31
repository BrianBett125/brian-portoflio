import { render, screen } from "@testing-library/react";
import AnalyticsDashboard from "../app/analytics/AnalyticsDashboard";

jest.mock("next-auth/react", () => ({
  useSession: () => ({ data: { user: { name: "Brian" } }, status: "authenticated" }),
}));

jest.mock("next/navigation", () => ({ useRouter: () => ({ push: jest.fn() }) }));

describe("private analytics dashboard", () => {
  test("shows an honest empty state instead of fabricated metrics", () => {
    const { container } = render(<AnalyticsDashboard />);

    expect(container.querySelector("main")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Analytics dashboard" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("No analytics data available");
    expect(screen.queryByText(/page views|top projects|blog post performance/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/\b\d{2,}\b/)).not.toBeInTheDocument();
  });
});
