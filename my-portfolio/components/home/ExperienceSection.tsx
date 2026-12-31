import { profile } from "@/src/content/profile";
import { homeCopy } from "@/src/content/home";
import SignalReveal from "./SignalReveal";
import ScrollTimelineRail from "./ScrollTimelineRail";
import styles from "./HomeSections.module.css";

function ExperienceDate({ startDate, endDate }: { startDate: string; endDate: string }) {
  return <p className={styles.experienceDate}>{startDate}<span aria-hidden="true"> — </span>{endDate}</p>;
}

function ExperienceDetails({
  summary,
  additionalSummary,
  highlightsTitle,
  highlights,
}: {
  summary: string;
  additionalSummary?: string;
  highlightsTitle?: string;
  highlights: readonly string[];
}) {
  return (
    <div className={styles.experienceBody}>
      <p>{summary}</p>
      {additionalSummary && <p>{additionalSummary}</p>}
      {highlightsTitle && <h4 className={styles.experienceHighlightsTitle}>{highlightsTitle}</h4>}
      {highlights.length > 0 && (
        <ul>
          {highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className={`page-container ${styles.section}`} aria-labelledby="experience-title">
      <header className={styles.heading}>
        <p className={styles.sectionEyebrow}>02 / Career</p>
        <h2 id="experience-title" className="section-title">{homeCopy.experienceTitle}</h2>
        <p>{homeCopy.experienceDescription}</p>
      </header>
      <ScrollTimelineRail>
      <div className={styles.experienceList} role="list" aria-label="Professional experience">
        {profile.experience.map((role, index) => (
          <SignalReveal className={styles.experienceEntry} delay={Math.min(index * 60, 300)} key={`${role.company}-${role.role}`}>
            {index === 0 ? (
              <article id={role.anchorId} className={`${styles.experienceItem} ${styles.currentRole}`} role="listitem">
                <div className={styles.experienceDateColumn}>
                  <ExperienceDate startDate={role.startDate} endDate={role.endDate} />
                  <span className={styles.currentBadge}>Current role</span>
                </div>
                <div className={styles.experienceMain}>
                  <div className={styles.experienceHeader}>
                    <h3 className={styles.experienceRole}>{role.role}</h3>
                    <p className={styles.experienceCompany}>{role.company} · {role.location}</p>
                  </div>
                  <ExperienceDetails
                    summary={role.summary}
                    additionalSummary={role.additionalSummary}
                    highlightsTitle={role.highlightsTitle}
                    highlights={role.highlights}
                  />
                </div>
              </article>
            ) : (
              <details id={role.anchorId} className={styles.experienceItem} role="listitem">
                <summary className={styles.experienceSummary}>
                  <div className={styles.experienceDateColumn}>
                    <ExperienceDate startDate={role.startDate} endDate={role.endDate} />
                  </div>
                  <div className={styles.experienceMain}>
                    <div className={styles.experienceHeader}>
                      <h3 className={styles.experienceRole}>{role.role}</h3>
                      <p className={styles.experienceCompany}>{role.company} · {role.location}</p>
                    </div>
                    <span className={styles.experienceToggle}>Role details</span>
                  </div>
                </summary>
                <div className={styles.experienceExpanded}>
                  <ExperienceDetails
                    summary={role.summary}
                    additionalSummary={role.additionalSummary}
                    highlightsTitle={role.highlightsTitle}
                    highlights={role.highlights}
                  />
                </div>
              </details>
            )}
          </SignalReveal>
        ))}
      </div>
      </ScrollTimelineRail>
    </section>
  );
}
