import { profile } from "@/src/content/profile";
import { homeCopy } from "@/src/content/home";
import styles from "./HomeSections.module.css";

export default function ExperienceSection() {
  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <header className={styles.heading}>
        <h2 id="experience-title">{homeCopy.experienceTitle}</h2>
        <p>{homeCopy.experienceDescription}</p>
      </header>
      <div className={styles.experienceList}>
        {profile.experience.map((role, index) => {
          const content = <div className={styles.experienceBody}>
            <p>{role.summary}</p>
            <ul>{role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
          </div>;
          return index === 0 ? (
            <article className={`${styles.experienceItem} ${styles.currentRole}`} key={`${role.company}-${role.role}`}>
              <div className={styles.experienceSummary}>
                <h3 className={styles.experienceRole}>{role.role}</h3>
                <p className={styles.experienceCompany}>{role.company} · {role.location}</p>
                <p className={styles.experienceDates}>{role.startDate} – {role.endDate}</p>
              </div>
              <span className={styles.currentBadge}>Current role</span>
              {content}
            </article>
          ) : (
            <details className={styles.experienceItem} key={`${role.company}-${role.role}`}>
              <summary className={styles.experienceSummary}>
                <h3 className={styles.experienceRole}>{role.role}</h3>
                <p className={styles.experienceCompany}>{role.company} · {role.location}</p>
                <p className={styles.experienceDates}>{role.startDate} – {role.endDate}</p>
              </summary>
              {content}
            </details>
          );
        })}
      </div>
    </section>
  );
}
