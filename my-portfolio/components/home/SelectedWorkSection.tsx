import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { homeCopy, type HomeWorkItem } from "@/src/content/home";
import ProjectScreenshot from "@/components/ProjectScreenshot";
import TechnologyBadge from "@/components/TechnologyBadge";
import SignalReveal from "./SignalReveal";
import styles from "./HomeSections.module.css";

function WorkVisual({ item, index }: { item: HomeWorkItem; index: number }) {
  const { project } = item;
  if (project.screenshots) {
    return (
      <SignalReveal variant="plane" tilt={index % 2 === 0 ? "left" : "right"} className={styles.workScreenshotPlane}>
        <Link className={styles.workScreenshotLink} href={`/projects/${project.slug}`} aria-label={`Open ${project.title} case study`}>
          <ProjectScreenshot
            screenshots={project.screenshots}
            className={styles.workScreenshot}
            sizes="(max-width: 700px) calc(100vw - 74px), 40vw"
            viewTransitionName={`project-image-${project.slug}`}
          />
        </Link>
      </SignalReveal>
    );
  }

  return (
    <div className={styles.workVisual} aria-hidden="true">
      <div className={styles.visualTop}>
        <span>{project.category}</span>
        <span>{project.homeYear}</span>
      </div>
      <div>
        <p className={styles.visualTitle}>{project.title}</p>
        <p className={styles.visualNote}>{project.impact}</p>
      </div>
      <div className={styles.visualFlow}>
        {project.techStack.slice(0, 4).map((step, index, steps) => (
          <span key={step}>{step}{index < steps.length - 1 && <i aria-hidden="true"> → </i>}</span>
        ))}
      </div>
    </div>
  );
}

function ProjectLinks({ item }: { item: HomeWorkItem }) {
  const { project } = item;
  return (
    <div className={styles.links}>
      <Link className={`ui-button ui-button-primary ${styles.caseStudyLink}`} href={`/projects/${project.slug}`}>Case study <ArrowRightIcon aria-hidden="true" /></Link>
      {project.liveDemoLink && <a href={project.liveDemoLink} target="_blank" rel="noreferrer">Live app <ArrowUpRightIcon aria-hidden="true" /></a>}
      {project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer">{project.githubLinkLabel ?? "Source"} <ArrowUpRightIcon aria-hidden="true" /></a>}
    </div>
  );
}

export default function SelectedWorkSection({ items }: { items: HomeWorkItem[] }) {
  return (
    <section id="work" className={`page-container ${styles.section}`} aria-labelledby="work-title">
      <header className={styles.heading}>
        <p className={styles.sectionEyebrow}>Featured</p>
        <h2 id="work-title" className="section-title">{homeCopy.workTitle}</h2>
        <p>{homeCopy.workDescription}</p>
      </header>
      <div className={styles.workList}>
        {items.map((item, index) => {
          const { project } = item;
          const decision = project.engineeringDecision ?? project.keyDecisions?.[0] ?? project.solution;
          return (
            <article className={styles.workRow} data-project-slug={project.slug} key={project.slug}>
              <WorkVisual item={item} index={index} />
              <div className={styles.workCopy}>
                <h3 className={styles.workTitle}>
                  <Link href={`/projects/${project.slug}`} style={{ viewTransitionName: `project-title-${project.slug}` }}>{project.title}</Link>
                </h3>
                <div className={styles.workMeta}>
                  {project.homeYear && <span className={styles.workYear}>{project.homeYear}</span>}
                  {project.teamProject && <span className={styles.teamProjectLabel}>Team project{project.collaborators?.length ? ` · with ${project.collaborators.join(", ")}` : ""}</span>}
                </div>
                <p className={styles.workProblem}><strong>Problem</strong>{project.problem}</p>
                <p className={styles.workDecision}><strong>Engineering decision</strong>{decision}</p>
                <div className={styles.tags} aria-label={`${project.title} stack`}>
                  {project.techStack.slice(0, 4).map((tool) => <TechnologyBadge name={tool} key={tool} />)}
                </div>
                <ProjectLinks item={item} />
                {project.liveDemoNote && <p className={styles.deploymentNote}>{project.liveDemoNote}</p>}
              </div>
            </article>
          );
        })}
      </div>
      <div className={styles.links}><Link href="/projects">Browse all projects <ArrowRightIcon aria-hidden="true" /></Link></div>
    </section>
  );
}
