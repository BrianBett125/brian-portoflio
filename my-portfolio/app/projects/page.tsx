import { getProjects } from "@/lib/projects";
import ProjectFilters from "./ProjectFilters";
import styles from "./Projects.module.css";

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <section className={styles.page} aria-labelledby="projects-title">
      <header className={styles.heading}>
        <p className={styles.eyebrow}>Selected work · six projects</p>
        <h1 id="projects-title">Projects</h1>
        <p>Products and systems with their problem, engineering decisions, and public implementation details.</p>
      </header>
      <ProjectFilters projects={projects} />
    </section>
  );
}
