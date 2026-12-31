import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getProjectBySlug, getProjects, isPublishedProject } from "@/lib/projects";
import { getCanonicalUrl } from "@/lib/site-url";
import ProjectScreenshot from "@/components/ProjectScreenshot";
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
  const project = getProjectBySlug(slug);
  if (!project || !isPublishedProject(project)) notFound();

  const hasVerifiedValue = (value: string | undefined) => Boolean(value && !value.includes("[TODO:"));
  const keyDecisions = (project.keyDecisions ?? []).filter(hasVerifiedValue);
  const detailSections = [
    ["Problem", project.problem],
    ["My role", project.myRole],
    ["Solution", project.solution],
    ["Outcome", project.impact],
  ].filter(([, body]) => hasVerifiedValue(body));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: getCanonicalUrl(`/projects/${project.slug}`),
    sameAs: project.githubLink ? [project.githubLink] : undefined,
    creator: { "@type": "Person", name: "Brian Bett" },
    programmingLanguage: project.techStack,
    about: project.techStack,
    keywords: project.techStack.join(", "),
  };

  return (
    <article className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/projects" className={`ui-link ${styles.back}`}>← All projects</Link>
      <header className={`ui-card ${styles.header}`}>
        <p className={styles.category}>{project.category}</p>
        <h1 style={{ viewTransitionName: `project-title-${project.slug}` }}>{project.title}</h1>
        <p className={styles.description}>{project.description}</p>
        <div className={styles.tags}>{project.techStack.map((technology) => <span className="ui-chip" key={technology}>{technology}</span>)}</div>
      </header>

      {project.screenshots && <ProjectScreenshot screenshots={project.screenshots} className={styles.screenshot} sizes="(max-width: 1080px) calc(100vw - 40px), 1060px" viewTransitionName={`project-image-${project.slug}`} />}

      <div className={styles.contentGrid}>
        <div className={styles.details}>
          {detailSections.map(([title, body]) => (
            <section className={`ui-card ${styles.detail}`} key={title}>
              <h2>{title}</h2>
              <p>{body}</p>
            </section>
          ))}
          {keyDecisions.length > 0 && <section className={`ui-card ${styles.detail}`}>
            <h2>Engineering decisions</h2>
            <ul>{keyDecisions.map((decision) => <li key={decision}>{decision}</li>)}</ul>
          </section>}
        </div>

        <aside className={styles.aside}>
          <section className={`ui-card ${styles.detail}`}>
            <h2>Architecture</h2>
            <ul>{project.architecture.map((part) => <li key={part}>{part}</li>)}</ul>
          </section>
          <section className={`ui-card ${styles.detail}`}>
            <h2>Technology choices</h2>
            <div className={styles.choices}>
              {project.whyThisStack.map((choice) => <div key={choice.tech}><h3>{choice.tech}</h3><p>{choice.reason}</p></div>)}
            </div>
          </section>
          <section className={`ui-card ${styles.detail}`}>
            <h2>Links</h2>
            <div className={styles.links}>
              {project.githubLink && <Link className="ui-button" href={project.githubLink} target="_blank" rel="noopener noreferrer">Source code ↗</Link>}
              {project.liveDemoLink && <Link className="ui-button" href={project.liveDemoLink} target="_blank" rel="noopener noreferrer">Live app ↗</Link>}
            </div>
          </section>
        </aside>
      </div>
    </article>
  );
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}
