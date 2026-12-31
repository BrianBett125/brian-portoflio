import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import ProjectFilters from "../app/projects/ProjectFilters";

jest.mock("next-plausible", () => ({ usePlausible: () => jest.fn() }));

const mockProjects = [
  {
    slug: "java-from-scratch", title: "Java From Scratch", description: "A progressive Java learning repository",
    problem: "Java fundamentals need structured practice.", techStack: ["Java"], whyThisStack: [], solution: "Organize Java fundamentals.", impact: "Makes practice visible.", architecture: ["Progressive Java exercises."], category: "Learning system",
  },
  {
    slug: "maarifa", title: "Maarifa", description: "Personal knowledge management app",
    problem: "Notes need a structure that is easy to return to.", techStack: ["Python", "Django"], whyThisStack: [], solution: "Capture and organize learning notes.", impact: "A searchable learning record.", architecture: ["Django application."], category: "Learning system",
  },
  {
    slug: "polling-app", title: "Polling App", description: "Polling application",
    problem: "Feedback can arrive too slowly.", techStack: ["Next.js", "TypeScript"], whyThisStack: [], solution: "Collect feedback.", impact: "Shorter feedback loops.", architecture: ["Next.js application."], category: "Real-time platform",
  },
];

describe("ProjectFilters", () => {
  test("lists every project and reports the result count", () => {
    render(<ProjectFilters projects={mockProjects} />);

    expect(screen.getByRole("link", { name: /Java From Scratch case study/i })).toHaveAttribute("href", "/projects/java-from-scratch");
    expect(screen.getByText("Maarifa")).toBeInTheDocument();
    expect(screen.getByText("Polling App")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("3 projects");
  });

  test("filters by technology and resets to all projects", () => {
    render(<ProjectFilters projects={mockProjects} />);
    const filter = screen.getByRole("combobox", { name: /filter by technology/i });

    fireEvent.change(filter, { target: { value: "Python" } });
    expect(screen.getByText("Maarifa")).toBeInTheDocument();
    expect(screen.queryByText("Java From Scratch")).not.toBeInTheDocument();
    expect(screen.queryByText("Polling App")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("1 project using Python");

    fireEvent.change(filter, { target: { value: "All" } });
    expect(screen.getByText("Java From Scratch")).toBeInTheDocument();
    expect(screen.getByText("Polling App")).toBeInTheDocument();
  });

  test("shows a useful empty state when a selected technology no longer has projects", () => {
    const { rerender } = render(<ProjectFilters projects={mockProjects} />);
    fireEvent.change(screen.getByRole("combobox", { name: /filter by technology/i }), { target: { value: "Java" } });
    rerender(<ProjectFilters projects={[]} />);

    expect(screen.getByRole("heading", { name: /no projects match this technology/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /show all projects/i }));
    expect(screen.getByRole("combobox", { name: /filter by technology/i })).toHaveValue("All");
  });
});
