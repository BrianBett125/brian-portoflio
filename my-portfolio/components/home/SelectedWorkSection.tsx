import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { homeCopy, type HomeWorkItem } from "@/src/content/home";
import ProjectScreenshot from "@/components/ProjectScreenshot";
import SignalReveal from "./SignalReveal";
import styles from "./HomeSections.module.css";

function WorkVisual({ item, index }: { item: HomeWorkItem; index: number }) {
  const { project, kind } = item;
  if (kind === "project" && project.screenshots) {
    return (
      <SignalReveal variant="plane" tilt={index % 2 === 0 ? "left" : "right"} className={styles.workScreenshotPlane}>
        <ProjectScreenshot
          screenshots={project.screenshots}
          className={styles.workScreenshot}
          sizes="(max-width: 700px) calc(100vw - 74px), 40vw"
          viewTransitionName={`project-image-${project.slug}`}
        />
      </SignalReveal>
    );
  }

  return (
    <div className={styles.workVisual} aria-hidden="true">
      <div className={styles.visualTop}>
        <span>{kind === "simulation" ? "Generic architecture" : project.category}</span>
        <span>{project.homeYear}</span>
      </div>
      <div>
        <p className={styles.visualTitle}>{kind === "simulation" ? "Purchase → access" : project.title}</p>
        <p className={styles.visualNote}>{kind === "simulation" ? "Payment confirmation, duplicate callback, and timeout paths." : project.impact}</p>
      </div>
      <div className={styles.visualFlow}>
        {(kind === "simulation" ? ["Subscriber", "Payment", "Access"] : project.techStack.slice(0, 4)).map((step, index, steps) => (
          <span key={step}>{step}{index < steps.length - 1 && <i aria-hidden="true"> → </i>}</span>
        ))}
      </div>
    </div>
  );
}

function ProjectLinks({ item }: { item: HomeWorkItem }) {
  const { project, kind } = item;
  if (kind === "simulation") {
    return <div className={styles.links}><a href="#request-trace-title">Follow the simulation <ArrowRightIcon aria-hidden="true" /></a></div>;
  }
  return (
    <div className={styles.links}>
      <Link href={`/projects/${project.slug}`}>Case study <ArrowRightIcon aria-hidden="true" /></Link>
      {project.liveDemoLink && <a href={project.liveDemoLink} target="_blank" rel="noreferrer">Live app <ArrowUpRightIcon aria-hidden="true" /></a>}
      {project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer">Source <ArrowUpRightIcon aria-hidden="true" /></a>}
    </div>
  );
}

export default function SelectedWorkSection({ items }: { items: HomeWorkItem[] }) {
  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <header className={styles.heading}>
        <h2 id="work-title">{homeCopy.workTitle}</h2>
        <p>{homeCopy.workDescription}</p>
      </header>
      <div className={styles.workList}>
        {items.map((item, index) => {
          const { project, kind } = item;
          const decision = project.engineeringDecision ?? project.keyDecisions?.[0] ?? project.solution;
          return (
            <article className={styles.workRow} data-project-slug={project.slug} key={project.slug}>
              <WorkVisual item={item} index={index} />
              <div className={styles.workCopy}>
                {kind === "simulation" && <span className={styles.simulationLabel}>Simulation</span>}
                <h3 className={styles.workTitle}>
                  {kind === "simulation" ? project.title : <Link href={`/projects/${project.slug}`} style={{ viewTransitionName: `project-title-${project.slug}` }}>{project.title}</Link>}
                </h3>
                {kind === "project" && project.homeYear && <span className={styles.workYear}>{project.homeYear}</span>}
                <p className={styles.workProblem}><strong>Problem</strong>{project.problem}</p>
                <p className={styles.workDecision}><strong>Engineering decision</strong>{decision}</p>
                {kind === "project" && <div className={styles.tags} aria-label={`${project.title} stack`}>
                  {project.techStack.map((tool) => <span className={styles.tag} key={tool}>{tool}</span>)}
                </div>}
                {kind === "simulation" && <div className={styles.tags}><span className={styles.tag}>Generic payment flow</span><span className={styles.tag}>No client data</span></div>}
                <ProjectLinks item={item} />
              </div>
            </article>
          );
        })}
      </div>
      <div className={styles.links}><Link href="/projects">Browse all projects <ArrowRightIcon aria-hidden="true" /></Link></div>
    </section>
  );
}
