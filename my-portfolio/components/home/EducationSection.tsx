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

export default function EducationSection() {
  return (
    <section id="education" className={`page-container ${styles.section}`} aria-labelledby="education-title">
      <header className={styles.heading}>
        <h2 id="education-title" className="section-title">{homeCopy.educationTitle}</h2>
      </header>
      <div className={styles.learningGrid}>
        <div className={styles.educationList}>
          {profile.education.map((item) => (
            <article className={styles.educationItem} key={item.institution}>
              <time>{item.startDate} – {item.endDate}</time>
              <h3>{item.institution}</h3>
              <p>{item.qualification}</p>
              <strong>{item.details}</strong>
              <p>{item.summary}</p>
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
    </section>
  );
}
