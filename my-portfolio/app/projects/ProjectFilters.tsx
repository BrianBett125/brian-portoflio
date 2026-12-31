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
      <div className={styles.filterBar}>
        <label className={styles.filterControl}>
          <span>Filter by technology</span>
          <select value={selectedTech} onChange={(event) => setSelectedTech(event.target.value)}>
            {techStacks.map((tech) => <option key={tech} value={tech}>{tech === "All" ? "All technologies" : tech}</option>)}
          </select>
        </label>
        <p className={styles.resultCount} role="status" aria-live="polite">
          {filteredProjects.length} {filteredProjects.length === 1 ? "project" : "projects"}
          {selectedTech !== "All" && ` using ${selectedTech}`}
        </p>
      </div>

      {filteredProjects.length > 0 ? (
        <ProjectBento projects={filteredProjects} featured={selectedTech === "All"} />
      ) : (
        <div className={styles.emptyState} role="status">
          <h2>No projects match this technology.</h2>
          <p>Try another technology or return to the full project list.</p>
          <button type="button" className="ui-button" onClick={() => setSelectedTech("All")}>Show all projects</button>
        </div>
      )}
    </>
  );
}
