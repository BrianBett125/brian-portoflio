"use client";

import { useState } from "react";
import ProjectBento from "@/components/ProjectBento";
import type { Project } from "@/lib/projects";
import styles from "./Projects.module.css";

export default function ProjectFilters({ projects }: { projects: Project[] }) {
  const [selectedTech, setSelectedTech] = useState("All");
  const techStacks = ["All", ...Array.from(new Set(projects.flatMap((p) => p.techStack)))];

  const filteredProjects =
    selectedTech === "All"
      ? projects
      : projects.filter((project) => project.techStack.includes(selectedTech));

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter projects by technology">
        {techStacks.map((tech) => (
          <button
            key={tech}
            type="button"
            onClick={() => setSelectedTech(tech)}
            className={`ui-chip ui-chip-interactive ${styles.filter}`}
            aria-pressed={selectedTech === tech}
          >
            {tech}
          </button>
        ))}
      </div>

      <ProjectBento projects={filteredProjects} featured={selectedTech === "All"} />
    </>
  );
}
