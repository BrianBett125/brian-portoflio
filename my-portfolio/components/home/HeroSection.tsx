import Image from "next/image";
import { ArrowRightIcon, ArrowUpRightIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import RequestTrace from "@/components/RequestTrace";
import { profile } from "@/src/content/profile";
import { homeCopy } from "@/src/content/home";
import SignalReveal from "./SignalReveal";
import styles from "./HomeSections.module.css";

export default function HeroSection() {
  return (
    <section id="top" className={`page-container ${styles.hero}`} aria-labelledby="home-title">
      <SignalReveal className={styles.heroCopy}>
        <div className={`${styles.heroIdentity} ${styles.heroEnter1}`}>
          <Image
            className={styles.heroPortrait}
            src="/images/brian-bett-profile.png"
            alt=""
            width={52}
            height={52}
            sizes="52px"
            priority
          />
          <div className={styles.heroIdentityText}>
            <span>{profile.name}</span>
            <span>{profile.headline}</span>
          </div>
        </div>
        <h1 id="home-title" className={styles.heroEnter2}>{homeCopy.heroTitle}</h1>
        <p className={`${styles.heroIntro} ${styles.heroEnter3}`}>{homeCopy.heroIntro}</p>
        <div className={`${styles.actions} ${styles.heroEnter4}`}>
          <a className="ui-button ui-button-primary" href="#work">View work <ArrowRightIcon aria-hidden="true" /></a>
          <a className="ui-button" href={`mailto:${profile.email}`}>Email me <EnvelopeIcon aria-hidden="true" /></a>
        </div>
        <nav className={`${styles.heroSocials} ${styles.heroEnter5}`} aria-label="Professional profiles">
          <a className={styles.heroSocialLink} href={profile.github} target="_blank" rel="noreferrer">
            <Image className={styles.githubMark} src="/icons/github.svg" alt="" width={18} height={18} />
            <span>GitHub</span>
            <ArrowUpRightIcon aria-hidden="true" />
          </a>
          <a className={styles.heroSocialLink} href={profile.linkedin} target="_blank" rel="noreferrer">
            <Image src="/icons/linkedin-in-white.png" alt="" width={18} height={17} />
            <span>LinkedIn</span>
            <ArrowUpRightIcon aria-hidden="true" />
          </a>
        </nav>
      </SignalReveal>
      <RequestTrace />
    </section>
  );
}
