import { ArrowUpIcon, ArrowUpRightIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { profile } from "@/src/content/profile";
import { footerNavigation } from "@/src/content/home";
import styles from "./PortfolioFooter.module.css";

export default function PortfolioFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.main}>
        <div className={styles.summary}>
          <Link className={styles.brand} href="/#top">{profile.name}</Link>
          <p>Software Engineer building backend and full-stack applications for dependable, practical operations.</p>
          <a href={`mailto:${profile.email}`}><EnvelopeIcon aria-hidden="true" /> {profile.email}</a>
        </div>
        <nav className={styles.column} aria-label="Explore">
          <h2>Explore</h2>
          {footerNavigation.map(({ label, href }) => <Link key={label} href={href}>{label}</Link>)}
        </nav>
        <nav className={styles.column} aria-label="Connect">
          <h2>Connect</h2>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRightIcon aria-hidden="true" /></a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRightIcon aria-hidden="true" /></a>
          <a href="tel:+254728085834">{profile.phone}</a>
        </nav>
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Brian Bett Kipkoech</span>
        <a className={styles.backToTop} href="#top">Back to top <ArrowUpIcon aria-hidden="true" /></a>
        <span>Built with care</span>
      </div>
    </footer>
  );
}
