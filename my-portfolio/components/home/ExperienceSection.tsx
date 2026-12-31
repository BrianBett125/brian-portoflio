import { profile } from "@/src/content/profile";
import { homeCopy } from "@/src/content/home";
import SignalReveal from "./SignalReveal";
import styles from "./HomeSections.module.css";

export default function ExperienceSection() {
  return (
    <section id="experience" className={`page-container ${styles.section}`} aria-labelledby="experience-title">
      <header className={styles.heading}>
        <h2 id="experience-title" className="section-title">{homeCopy.experienceTitle}</h2>
        <p>{homeCopy.experienceDescription}</p>
      </header>
      <div className={styles.experienceList}>
        {profile.experience.map((role, index) => {
          const metadata = <div className={styles.experienceMeta}>
            <p className={styles.experienceCompany}>{role.company} · {role.location}</p>
            <p className={styles.experienceDates}>{role.startDate} – {role.endDate}</p>
          </div>;
          const content = <div className={styles.experienceBody}>
            <p>{role.summary}</p>
            <ul>{role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </div>;
          return (
            <SignalReveal className={styles.experienceEntry} key={`${role.company}-${role.role}`}>
              {index === 0 ? (
                <article id={role.anchorId} className={`${styles.experienceItem} ${styles.currentRole}`}>
                  <div className={styles.experienceSummary}>
                    <h3 className={styles.experienceRole}>{role.role}</h3>
                    {metadata}
                  </div>
                  <span className={styles.currentBadge}>Current role</span>
                  <div className={styles.experienceBody}>
                    <p>{role.summary}</p>
                    <ul>{role.highlights.slice(0, 2).map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                    {role.highlights.length > 2 && <details className={styles.moreExperience}>
                      <summary>More responsibilities</summary>
                      <ul>{role.highlights.slice(2).map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                    </details>}
                  </div>
                </article>
              ) : (
                <details id={role.anchorId} className={styles.experienceItem}>
                  <summary className={styles.experienceSummary}>
                    <h3 className={styles.experienceRole}>{role.role}</h3>
                    {metadata}
                  </summary>
                  {content}
                </details>
              )}
            </SignalReveal>
          );
        })}
      </div>
    </section>
  );
}
