"use client";

import Link from "next/link";
import type { Project } from "@/lib/projects";
import { usePlausible } from "next-plausible";
import ProjectScreenshot from "@/components/ProjectScreenshot";
import styles from "./ProjectBento.module.css";

type ProjectBentoProps = { projects: Project[]; featured?: boolean };

export default function ProjectBento({ projects, featured = false }: ProjectBentoProps) {
  const plausible = usePlausible();
  return (
    <div className={styles.grid}>
      {projects.map((project, index) => (
        <Link
          key={project.slug}
          href={`/projects/${project.slug}`}
          onClick={() => plausible("Project Case Study Click", { props: { project: project.title } })}
          aria-label={`${project.title} case study`}
          className={`ui-card ui-card-interactive ${styles.card}${featured && index === 0 ? ` ${styles.featured}` : ""}`}
        >
          {project.screenshots && <ProjectScreenshot screenshots={project.screenshots} className={styles.preview} sizes="(max-width: 650px) calc(100vw - 82px), (max-width: 1160px) 45vw, 520px" />}
          <span className={styles.category}>{project.category}</span>
          <h2 style={{ viewTransitionName: `project-title-${project.slug}` }}>{project.title}</h2>
          <p>{featured ? project.problem : project.description}</p>
          <div className={styles.tags} aria-label={`${project.title} technology stack`}>
            {project.techStack.slice(0, featured && index === 0 ? 6 : 4).map((technology) => (
              <span className="ui-chip" key={technology}>{technology}</span>
            ))}
          </div>
          <span className={styles.action}>Case study <span aria-hidden="true">→</span></span>
        </Link>
      ))}
    </div>
  );
}
