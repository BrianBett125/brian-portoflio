import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/outline";
import { profile } from "@/src/content/profile";
import { homeCopy } from "@/src/content/home";
import SignalReveal from "./SignalReveal";
import styles from "./HomeSections.module.css";

export default function ContactSection() {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className="page-container">
        <h2 id="contact-title" className="section-title">{homeCopy.contactTitle}</h2>
        <p>{homeCopy.contactDescription}</p>
        <SignalReveal className={styles.contactLinksReveal}>
          <div className={styles.contactLinks}>
            <a className="ui-button ui-button-primary" href={`mailto:${profile.email}`}>Email me <EnvelopeIcon aria-hidden="true" /></a>
            <Link className="ui-button" href="/contact">Contact form <ArrowRightIcon aria-hidden="true" /></Link>
            <a href={`tel:${profile.phone.replaceAll(" ", "")}`}><PhoneIcon aria-hidden="true" />{profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRightIcon aria-hidden="true" /></a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRightIcon aria-hidden="true" /></a>
          </div>
        </SignalReveal>
      </div>
    </section>
  );
}
