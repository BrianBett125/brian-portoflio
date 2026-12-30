import { ArrowRightIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import RequestTrace from "@/components/RequestTrace";
import { profile } from "@/src/content/profile";
import { homeCopy } from "@/src/content/home";
import styles from "./HomeSections.module.css";

export default function HeroSection() {
  return (
    <section id="top" className={styles.hero} aria-labelledby="home-title">
      <div>
        <h1 id="home-title">{homeCopy.heroTitle}</h1>
        <p className={styles.heroIntro}>{homeCopy.heroIntro}</p>
        <div className={styles.actions}>
          <a className={`${styles.button} ${styles.buttonPrimary}`} href="#work">View work <ArrowRightIcon aria-hidden="true" /></a>
          <a className={styles.button} href={`mailto:${profile.email}`}>Email me <EnvelopeIcon aria-hidden="true" /></a>
        </div>
      </div>
      <RequestTrace />
    </section>
  );
}
