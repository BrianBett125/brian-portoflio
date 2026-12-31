import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import { profile } from "@/src/content/profile";
import { earlierCertifications, featuredCertifications, homeCopy } from "@/src/content/home";
import styles from "./HomeSections.module.css";

function Certificate({ name, issuer, url }: { name: string; issuer: string; url?: string }) {
  return (
    <article className={styles.certificateItem}>
      <div>
        <h3>{name}</h3>
        <p>{issuer}</p>
      </div>
      {url && <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Credential details: ${name}`}>
        View <ArrowUpRightIcon aria-hidden="true" />
      </a>}
    </article>
  );
}

export default function EducationSection({
  layout = "expanded",
  title = homeCopy.educationTitle,
}: {
  layout?: "expanded" | "experience";
  title?: string;
}) {
  return (
    <section id="education" className={`page-container ${styles.section}`} aria-labelledby="education-title">
      <header className={styles.heading}>
        <p className={styles.sectionEyebrow}>03 / Credentials</p>
        <h2 id="education-title" className="section-title">{title}</h2>
      </header>
      {layout === "experience" ? (
        <>
          <div className={styles.experienceList} role="list" aria-label="Education">
            {profile.education.map((item) => (
              <article className={styles.experienceItem} role="listitem" key={item.qualification}>
                <div className={styles.experienceDateColumn}>
                  <p className={styles.experienceDate}><time>{item.dateRange}</time></p>
                </div>
                <div className={styles.experienceMain}>
                  <div className={styles.experienceHeader}>
                    <h3 className={styles.experienceRole}>{item.qualification}</h3>
                    <p className={styles.experienceCompany}>{item.institution}</p>
                  </div>
                  <div className={styles.experienceBody}>
                    <p className={styles.educationResult}>{item.details}</p>
                    <p>{item.summary}</p>
                    <a className={styles.educationCredential} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`View credential: ${item.qualification}`}>
                      View credential <ArrowUpRightIcon aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className={styles.educationCertificates}>
            <h3 className={styles.experienceRole}>Certifications</h3>
            <div className={styles.certificateList}>
              {featuredCertifications.map((item) => <Certificate key={`${item.issuer}-${item.name}`} {...item} />)}
            </div>
            <details className={styles.olderCertificates}>
              <summary>More certificates & transcripts ({earlierCertifications.length})</summary>
              <div className={styles.certificateList}>
                {earlierCertifications.map((item) => <Certificate key={`${item.issuer}-${item.name}`} {...item} />)}
              </div>
            </details>
          </div>
        </>
      ) : (
        <div className={styles.learningGrid}>
          <div className={styles.educationList}>
            {profile.education.map((item) => (
              <article className={styles.educationItem} key={item.qualification}>
                <time>{item.dateRange}</time>
                <h3>{item.institution}</h3>
                <p>{item.qualification}</p>
                <strong>{item.details}</strong>
                <p>{item.summary}</p>
                <a className={styles.educationCredential} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`View credential: ${item.qualification}`}>
                  View credential <ArrowUpRightIcon aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
          <div>
            <div className={styles.certificateList}>
              {featuredCertifications.map((item) => <Certificate key={`${item.issuer}-${item.name}`} {...item} />)}
            </div>
            <details className={styles.olderCertificates}>
              <summary>Earlier certificates ({earlierCertifications.length})</summary>
              <div className={styles.certificateList}>
                {earlierCertifications.map((item) => <Certificate key={`${item.issuer}-${item.name}`} {...item} />)}
              </div>
            </details>
          </div>
        </div>
      )}
    </section>
  );
}
