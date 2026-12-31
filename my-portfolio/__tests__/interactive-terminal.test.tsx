import { fireEvent, render, screen } from "@testing-library/react";
import InteractiveTerminal, { runTerminalCommand } from "../components/InteractiveTerminal";

describe("interactive terminal", () => {
  test("handles documented commands and unknown inputs", () => {
    expect(runTerminalCommand("help").output.join("\n")).toContain("Available commands:");
    expect(runTerminalCommand("projects").output.join("\n")).toContain("/projects/maarifa");
    expect(runTerminalCommand("stack").output.join("\n")).toContain("PostgreSQL");
    expect(runTerminalCommand("about").output.join("\n")).toContain("Brian Bett Kipkoech");
    expect(runTerminalCommand("contact").output.join("\n")).toContain("brianbett756@gmail.com");
    expect(runTerminalCommand("clear")).toEqual({ output: [], clear: true });
    expect(runTerminalCommand("rm -rf").output[0]).toContain("Unknown command: rm -rf");
  });

  test("runs typed commands, supports ArrowUp history, and clears output", () => {
    render(<InteractiveTerminal />);
    const input = screen.getByLabelText("Terminal command");

    fireEvent.change(input, { target: { value: "stack" } });
    fireEvent.submit(input.closest("form")!);
    expect(screen.getByRole("log", { name: "Terminal output" })).toHaveTextContent("Core stack:");

    fireEvent.keyDown(input, { key: "ArrowUp" });
    expect(input).toHaveValue("stack");

    fireEvent.click(screen.getByRole("button", { name: "clear" }));
    expect(screen.getByRole("log", { name: "Terminal output" })).toHaveTextContent("Output cleared.");
  });
});
