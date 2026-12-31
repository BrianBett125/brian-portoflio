import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import type { GitHubRepoSummary } from "@/lib/github";
import { formatPostDate } from "@/lib/format-post-date";
import { profile } from "@/src/content/profile";
import SpotlightCard from "@/components/SpotlightCard";
import styles from "./GitHubActivity.module.css";

export default function GitHubActivity({ repos = [] }: { repos?: GitHubRepoSummary[] }) {
  return (
    <section id="github" className={`page-container ${styles.section}`} aria-labelledby="github-activity-title">
      <header className={styles.heading}>
        <div>
          <p className="eyebrow">Public repositories</p>
          <h2 id="github-activity-title" className="section-title">GitHub activity</h2>
          <p className={styles.intro}>Recent public repositories fetched from the GitHub API for BrianBett125.</p>
        </div>
        <a className="ui-button" href={profile.github} target="_blank" rel="noopener noreferrer">
          View profile <ArrowUpRightIcon aria-hidden="true" />
        </a>
      </header>

      {repos.length > 0 ? (
        <ul className={styles.grid} aria-label="Recently updated public GitHub repositories">
          {repos.map((repo) => {
            const updated = formatPostDate(repo.updatedAt);
            return (
              <SpotlightCard as="li" key={repo.url} className={`ui-card ui-card-interactive ${styles.card}`}>
                <a href={repo.url} target="_blank" rel="noopener noreferrer" className={styles.cardLink}>
                  <div className={styles.cardTop}>
                    <h3>{repo.name}</h3>
                    <ArrowUpRightIcon aria-hidden="true" />
                  </div>
                  <p className={styles.description}>
                    {repo.description || "Public repository on GitHub."}
                  </p>
                  <div className={styles.meta}>
                    {repo.language && <span className="ui-chip">{repo.language}</span>}
                    {repo.stars > 0 && <span>{repo.stars} {repo.stars === 1 ? "star" : "stars"}</span>}
                    {updated && <time dateTime={repo.updatedAt}>Updated {updated}</time>}
                  </div>
                </a>
              </SpotlightCard>
            );
          })}
        </ul>
      ) : (
        <div className={`ui-card ${styles.fallback}`} role="status">
          <p>Live GitHub repository data is temporarily unavailable. Browse all public repositories directly on GitHub.</p>
          <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">
            github.com/BrianBett125 <ArrowUpRightIcon aria-hidden="true" />
          </a>
        </div>
      )}
    </section>
  );
}
