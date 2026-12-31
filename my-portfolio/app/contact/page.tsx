import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import { getCanonicalUrl } from "@/lib/site-url";
import { CodeBracketIcon, LinkIcon, MapPinIcon } from "@heroicons/react/24/outline";
import { profile } from "@/src/content/profile";
import styles from "./Contact.module.css";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Brian Bett.",
  alternates: { canonical: getCanonicalUrl("/contact") },
  openGraph: {
    title: "Brian Bett – Contact",
    description: "Get in touch with Brian Bett.",
    url: getCanonicalUrl("/contact"),
    images: ["/opengraph-image"],
    siteName: "Brian Bett Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <section className={styles.page} aria-labelledby="contact-title">
      <div className={styles.copy}>
        <h1 id="contact-title">Build the next useful system.</h1>
        <p>Use the form or email me directly.</p>
        <div className={styles.links}>
          <CopyEmail email={profile.email} />
          <a className="ui-button" href={`mailto:${profile.email}`}>Open in mail app</a>
          <a className="ui-button" href={`tel:${profile.phone.replaceAll(" ", "")}`}>{profile.phone}</a>
          <a className="ui-button" href={profile.github} target="_blank" rel="noreferrer"><CodeBracketIcon aria-hidden="true" />GitHub</a>
          <a className="ui-button" href={profile.linkedin} target="_blank" rel="noreferrer"><LinkIcon aria-hidden="true" />LinkedIn</a>
          <span className="ui-chip"><MapPinIcon aria-hidden="true" />{profile.location}</span>
        </div>
      </div>
      <div className={styles.formPanel}>
        <ContactForm />
      </div>
    </section>
  );
}
