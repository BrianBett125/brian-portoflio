"use client";

import { useRef, useState } from "react";
import { profile } from "@/src/content/profile";
import { projects } from "@/src/content/projects";
import styles from "./InteractiveTerminal.module.css";

type TerminalEntry = {
  id: number;
  command: string;
  output: string[];
};

const QUICK_COMMANDS = ["help", "projects", "stack", "about", "contact", "clear"] as const;

export function runTerminalCommand(raw: string): { output: string[]; clear?: boolean } {
  const command = raw.trim().toLowerCase();
  if (!command) return { output: [] };

  switch (command) {
    case "help":
      return {
        output: [
          "Available commands:",
          "  help     List available commands",
          "  about    Short introduction",
          "  projects List public portfolio projects",
          "  stack    Core engineering technologies",
          "  contact  Email, phone, GitHub, and LinkedIn",
          "  clear    Clear terminal output",
        ],
      };
    case "about":
      return {
        output: [
          `${profile.name} — ${profile.headline}`,
          profile.valueStatement,
          `Location: ${profile.location}`,
        ],
      };
    case "projects":
      return {
        output: projects.map((project) => `- ${project.title} (${project.category}): /projects/${project.slug}`),
      };
    case "stack":
      return {
        output: [`Core stack: ${profile.stack.join(", ")}`],
      };
    case "contact":
      return {
        output: [
          `Email:    ${profile.email}`,
          `Phone:    ${profile.phone}`,
          `GitHub:   ${profile.github}`,
          `LinkedIn: ${profile.linkedin}`,
        ],
      };
    case "clear":
      return { output: [], clear: true };
    default:
      return {
        output: [`Unknown command: ${raw.trim()}. Type "help" to see available commands.`],
      };
  }
}

export default function InteractiveTerminal() {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 0,
      command: "help",
      output: runTerminalCommand("help").output,
    },
  ]);
  const [history, setHistory] = useState<string[]>(["help"]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const result = runTerminalCommand(trimmed);
    setHistory((prev) => [trimmed, ...prev.slice(0, 19)]);
    setHistoryIndex(-1);
    setInput("");

    if (result.clear) {
      setEntries([]);
      return;
    }

    const id = nextId.current++;
    setEntries((prev) => [...prev, { id, command: trimmed, output: result.output }]);
  };

  return (
    <section id="terminal" className={`page-container ${styles.section}`} aria-labelledby="terminal-title">
      <header className={styles.heading}>
        <p className="eyebrow">Interactive</p>
        <h2 id="terminal-title" className="section-title">Quick terminal</h2>
        <p className={styles.intro}>Run a small set of local, read-only commands to inspect portfolio info.</p>
      </header>

      <div className={`ui-card ${styles.terminal}`}>
        <div className={styles.chrome} aria-hidden="true">
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.dot} />
          <span className={styles.title}>brian@portfolio:~</span>
          <span className={styles.statusDot} />
          <span className={styles.statusText}>local · read-only</span>
        </div>

        <div className={styles.quickBar} role="group" aria-label="Quick terminal commands">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              className={`ui-chip ui-chip-interactive ${styles.quickButton}`}
              onClick={() => {
                execute(cmd);
                inputRef.current?.focus();
              }}
            >
              {cmd}
            </button>
          ))}
        </div>

        <div className={styles.output} role="log" aria-live="polite" aria-label="Terminal output">
          {entries.length === 0 ? (
            <p className={styles.muted}>Output cleared. Type &quot;help&quot; to list commands.</p>
          ) : (
            entries.map((entry) => (
              <div key={entry.id} className={styles.entry}>
                <p className={styles.promptLine}>
                  <span className={styles.prompt} aria-hidden="true">$</span> {entry.command}
                </p>
                {entry.output.map((line, index) => (
                  <pre key={`${entry.id}-${index}`} className={styles.line}>{line}</pre>
                ))}
              </div>
            ))
          )}
        </div>

        <form
          className={styles.inputRow}
          onSubmit={(event) => {
            event.preventDefault();
            execute(input);
          }}
        >
          <label htmlFor="portfolio-terminal-input" className="sr-only">
            Terminal command
          </label>
          <span className={styles.prompt} aria-hidden="true">$</span>
          <input
            ref={inputRef}
            id="portfolio-terminal-input"
            type="text"
            className={styles.input}
            value={input}
            autoComplete="off"
            spellCheck={false}
            placeholder="Type help, projects, stack, about, contact, or clear"
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "ArrowUp" && history.length > 0) {
                event.preventDefault();
                const next = Math.min(history.length - 1, historyIndex + 1);
                setHistoryIndex(next);
                setInput(history[next]);
              } else if (event.key === "ArrowDown") {
                event.preventDefault();
                if (historyIndex <= 0) {
                  setHistoryIndex(-1);
                  setInput("");
                } else {
                  const next = historyIndex - 1;
                  setHistoryIndex(next);
                  setInput(history[next]);
                }
              }
            }}
          />
          <button type="submit" className={`ui-button ${styles.runButton}`}>Run</button>
        </form>
      </div>
    </section>
  );
}
