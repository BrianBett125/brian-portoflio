import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EducationSection from "@/components/home/EducationSection";
import { getCanonicalUrl } from "@/lib/site-url";
import { profile } from "@/src/content/profile";
import { storyPrinciples } from "@/src/content/home";
import styles from "./About.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Brian Bett, a software engineer building backend and full-stack applications for practical, day-to-day work.",
  alternates: {
    canonical: getCanonicalUrl("/about"),
  },
  openGraph: {
    title: "Brian Bett - About",
    description:
      "About Brian Bett, a software engineer building backend and full-stack applications for practical, day-to-day work.",
    url: getCanonicalUrl("/about"),
    images: ["/opengraph-image"],
    siteName: "Brian Bett Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <main className={`page-container ${styles.page}`}>
        <header className={styles.intro}>
          <div className={styles.introCopy}>
            <p className={styles.eyebrow}>About Brian</p>
            <h1>Software for the work that has to get done.</h1>
            <p className={styles.lede}>
              I&apos;m Brian Bett, a software engineer working across backend
              systems and full-stack applications. I care about making complex
              workflows clearer, dependable, and easier to support.
            </p>
            <nav className={styles.links} aria-label="About links">
              <Link href="/#work">Selected work <span aria-hidden="true">↗</span></Link>
              <Link href="/#experience">Experience <span aria-hidden="true">↗</span></Link>
              <Link href="/contact">Get in touch <span aria-hidden="true">↗</span></Link>
            </nav>
          </div>
          <figure className={styles.portrait}>
            <Image
              src="/images/brian-bett-profile.png"
              alt={profile.name}
              width={800}
              height={800}
              priority
              sizes="(max-width: 760px) 100vw, 42vw"
            />
            <figcaption>{profile.name} · Nairobi, Kenya</figcaption>
          </figure>
        </header>

        <section className={styles.story} aria-label="How I work">
          <article className={styles.storyBlock}>
            <p className={styles.sectionLabel}>What I build</p>
            <h2>Products and systems shaped around real workflows.</h2>
            <p>
              My public project work includes a Django learning journal, a
              real-time polling app, a football-training team project, a
              construction inventory workflow, and a small C shell. My
              professional work also spans business software and speech and
              language data quality.
            </p>
            <p>
              Across those settings, I start by understanding the people,
              information, and constraints involved. Then I work toward an
              implementation that is clear to use and practical to maintain.
            </p>
          </article>
          <article className={styles.storyBlock}>
            <p className={styles.sectionLabel}>How I work</p>
            <h2>Understand the details. Make the result dependable.</h2>
            <p>
              I pay attention to data boundaries, permissions, failure paths,
              and the everyday experience around a feature. I like precise
              communication, tested behavior, and leaving useful context for
              the next person who has to work on a system.
            </p>
            <p>
              My current focus is backend and full-stack engineering, with
              Java, Spring Boot, Python, Django, PostgreSQL, and Docker among
              the technologies in my core stack.
            </p>
          </article>
        </section>

        <section className={styles.principles} aria-labelledby="principles-title">
          <div className={styles.principlesHeading}>
            <p className={styles.sectionLabel}>Working principles</p>
            <h2 id="principles-title">A few things I bring to the work.</h2>
          </div>
          <div className={styles.principleGrid}>
            {storyPrinciples.map((principle, index) => (
              <article className={styles.principle} key={principle.title}>
                <span aria-hidden="true">0{index + 1}</span>
                <h3>{principle.title}</h3>
                <p>{principle.detail}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <EducationSection />
    </>
  );
}
