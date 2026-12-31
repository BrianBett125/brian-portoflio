import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getProjectBySlug, getProjects, isPublishedProject } from "@/lib/projects";
import { getCanonicalUrl } from "@/lib/site-url";
import ProjectScreenshot from "@/components/ProjectScreenshot";
import TechnologyBadge from "@/components/TechnologyBadge";
import styles from "./ProjectDetail.module.css";

interface ProjectPageProps { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || !isPublishedProject(project)) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: getCanonicalUrl(`/projects/${slug}`) },
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      url: getCanonicalUrl(`/projects/${slug}`),
      images: [`/projects/${slug}/opengraph-image`],
      siteName: "Brian Bett Portfolio",
      locale: "en_US",
    },
    twitter: { card: "summary", title: project.title, description: project.description, images: [`/projects/${slug}/opengraph-image`] },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const allProjects = await getProjects();
  const projectIndex = allProjects.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? allProjects[projectIndex] : undefined;
  if (!project || !isPublishedProject(project)) notFound();
  const previousProject = projectIndex > 0 ? allProjects[projectIndex - 1] : undefined;
  const nextProject = projectIndex < allProjects.length - 1 ? allProjects[projectIndex + 1] : undefined;

  const hasVerifiedValue = (value: string | undefined) => Boolean(value && !value.includes("[TODO:"));
  const keyDecisions = (project.keyDecisions ?? []).filter(hasVerifiedValue);
  const detailSections = [
    ["The challenge", project.problem],
    ["My role", project.myRole],
    ["The approach", project.solution],
    ["Outcome", project.impact],
  ].filter(([, body]) => hasVerifiedValue(body));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: getCanonicalUrl(`/projects/${project.slug}`),
    sameAs: [project.githubLink, project.liveDemoLink].filter(Boolean),
    creator: { "@type": "Person", name: "Brian Bett" },
    programmingLanguage: project.techStack,
    about: project.techStack,
    keywords: project.techStack.join(", "),
  };

  return (
    <article className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/projects" className={`ui-link ${styles.back}`}><span aria-hidden="true">←</span> All projects</Link>

      <header className={styles.header}>
        <div className={styles.meta}>
          <span>{project.category}</span>
          {project.homeYear && <span>{project.homeYear}</span>}
          {project.teamProject && <span className={styles.teamBadge}>Team project</span>}
        </div>
        <h1 style={{ viewTransitionName: `project-title-${project.slug}` }}>{project.title}</h1>
        <p className={styles.description}>{project.description}</p>
        {project.teamProject && project.collaborators?.length ? (
          <p className={styles.credit}>Built with {project.collaborators.join(", ")}</p>
        ) : null}
        <div className={styles.tags} aria-label="Technology stack">
          {project.techStack.map((technology) => <TechnologyBadge key={technology} name={technology} />)}
        </div>
      </header>

      {project.screenshots ? (
        <ProjectScreenshot screenshots={project.screenshots} className={styles.screenshot} mode="detail" sizes="(max-width: 1080px) calc(100vw - 40px), 1060px" viewTransitionName={`project-image-${project.slug}`} />
      ) : (
        <div className={styles.unavailablePreview}>
          <span className={styles.previewLabel}>Project overview</span>
          <strong>No product screenshot available</strong>
          <p>Read the case-study copy below for verified project details.</p>
        </div>
      )}
      {project.liveDemoNote && <p className={styles.linkNote}>{project.liveDemoNote}</p>}

      <div className={styles.contentGrid}>
        <div className={styles.details}>
          {detailSections.map(([title, body], index) => (
            <section className={styles.narrative} key={title}>
              <span className={styles.sectionNumber}>{String(index + 1).padStart(2, "0")}</span>
              <div><h2>{title}</h2><p>{body}</p></div>
            </section>
          ))}
          {keyDecisions.length > 0 && <section className={styles.narrative}>
            <span className={styles.sectionNumber}>{String(detailSections.length + 1).padStart(2, "0")}</span>
            <div><h2>Engineering decisions</h2><ul>{keyDecisions.map((decision) => <li key={decision}>{decision}</li>)}</ul></div>
          </section>}
          <section className={styles.technologyChoices}>
            <p className={styles.sectionLabel}>Technology choices</p>
            <div className={styles.choices}>
              {project.whyThisStack.map((choice) => <div className={styles.choice} key={choice.tech}><h3>{choice.tech}</h3><p>{choice.reason}</p></div>)}
            </div>
          </section>
        </div>

        <aside className={styles.aside} aria-label={`${project.title} project details`}>
          <section className={styles.sideSection}>
            <p className={styles.sectionLabel}>System shape</p>
            <ol className={styles.architecture}>
              {project.architecture.map((part) => <li key={part}>{part}</li>)}
            </ol>
          </section>
          <section className={styles.sideSection}>
            <p className={styles.sectionLabel}>Project links</p>
            <div className={styles.links}>
              {project.githubLink && <Link className="ui-button" href={project.githubLink} target="_blank" rel="noopener noreferrer">{project.githubLinkLabel ?? "Source code"} <span aria-hidden="true">↗</span></Link>}
              {project.liveDemoLink && <Link className="ui-button" href={project.liveDemoLink} target="_blank" rel="noopener noreferrer">Live app <span aria-hidden="true">↗</span></Link>}
            </div>
          </section>
        </aside>
      </div>

      {(previousProject || nextProject) && (
        <nav aria-label="Project navigation" className={styles.projectNavigation}>
          {previousProject ? (
            <Link href={`/projects/${previousProject.slug}`}>
              <span>Previous project</span>
              <strong>{previousProject.title}</strong>
            </Link>
          ) : <span />}
          {nextProject ? (
            <Link className={styles.nextProject} href={`/projects/${nextProject.slug}`}>
              <span>Next project</span>
              <strong>{nextProject.title}</strong>
            </Link>
          ) : <span />}
        </nav>
      )}
    </article>
  );
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}
