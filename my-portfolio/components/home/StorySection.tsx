import Image from "next/image";
import { profile } from "@/src/content/profile";
import { homeCopy, storyPrinciples } from "@/src/content/home";
import SignalReveal from "./SignalReveal";
import styles from "./HomeSections.module.css";

export default function StorySection() {
  return (
    <section id="about" className={`page-container ${styles.section} ${styles.storyGrid}`} aria-labelledby="about-title">
      <header className={styles.heading}>
        <p className={styles.sectionEyebrow}>Approach</p>
        <h2 id="about-title" className="section-title">{homeCopy.storyTitle}</h2>
        <p>{homeCopy.storyDescription}</p>
      </header>
      <div className={styles.storyIntroRow}>
        <figure className={styles.storyPortrait}>
          <SignalReveal className={styles.storyReveal}>
            <div className={styles.portraitFrame}>
              <Image
                src="/images/brian-bett-profile.png"
                alt={profile.name}
                width={800}
                height={800}
                sizes="(max-width: 800px) 240px, 280px"
              />
            </div>
          </SignalReveal>
          <figcaption className={styles.caption}>{profile.name}</figcaption>
        </figure>
        <SignalReveal className={styles.storyCopy}>
          {homeCopy.storyParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </SignalReveal>
      </div>
      <div className={styles.storyPrinciplesRow}>
        <div className={styles.principles} aria-label="Working principles">
          {storyPrinciples.map((principle) => (
            <p className={styles.principle} key={principle.title}>
              <strong>{principle.title}</strong>
              {principle.detail}
            </p>
          ))}
        </div>
        <figure className={styles.workspace}>
          <SignalReveal className={styles.storyReveal}>
            <div className={styles.workspaceFrame}>
              <Image
                src="/images/brian-bett-at-work.jpeg"
                alt="Brian working at a desk with several laptops and a terminal open."
                width={1448}
                height={1086}
                sizes="(max-width: 800px) calc(100vw - 40px), 520px"
              />
            </div>
          </SignalReveal>
          <figcaption className={styles.caption}>Workspace for building and testing software.</figcaption>
        </figure>
      </div>
    </section>
  );
}
