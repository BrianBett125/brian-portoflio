import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import { getCanonicalUrl } from "@/lib/site-url";
import { CodeBracketIcon, LinkIcon, MapPinIcon } from "@heroicons/react/24/outline";
import { profile } from "@/src/content/profile";

const EMAIL = "brianbett756@gmail.com";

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
    <section className="relative w-full overflow-hidden px-4 py-12 sm:px-6 lg:py-20">
      <div className="absolute left-0 top-0 -z-10 h-80 w-80 rounded-full bg-accent-primary/20 blur-3xl" />
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.85fr_1fr] lg:items-start">
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-secondary">
            Contact
          </p>
          <h1 className="text-3xl font-black tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Build the next useful system.
          </h1>
          <p className="text-base leading-8 text-foreground-secondary lg:text-lg">
            Send a message directly to brianbett756@gmail.com. If the server
            email provider is unavailable, the form opens a prepared email in
            your mail app.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <CopyEmail email={EMAIL} />
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-ui-border/10 bg-ui-surface/[0.05] px-4 py-3 text-sm font-semibold text-foreground transition hover:border-accent-secondary/50 hover:bg-ui-surface/[0.08]"
            >
              Open in mail app
            </a>
            <a
              href="tel:+254728085834"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border border-ui-border/10 bg-ui-surface/[0.05] px-4 py-3 text-sm font-semibold text-foreground transition hover:border-accent-secondary/50 hover:bg-ui-surface/[0.08]"
            >
              +254 728 085 834
            </a>
            <a
              href="https://github.com/BrianBett125"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-ui-border/10 bg-ui-surface/[0.05] px-4 py-3 text-sm font-semibold text-foreground transition hover:border-accent-primary/50 hover:bg-ui-surface/[0.08]"
            >
              <CodeBracketIcon className="h-4 w-4 text-accent-secondary" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-ui-border/10 bg-ui-surface/[0.05] px-4 py-3 text-sm font-semibold text-foreground transition hover:border-accent-primary/50 hover:bg-ui-surface/[0.08]"
            >
              <LinkIcon className="h-4 w-4 text-accent-secondary" aria-hidden="true" />
              LinkedIn
            </a>
            <p className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-ui-border/10 bg-ui-surface/[0.05] px-4 py-3 text-sm font-semibold text-foreground-secondary">
              <MapPinIcon className="h-4 w-4 text-accent-secondary" aria-hidden="true" />
              {profile.location}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-ui-border/10 bg-ui-surface/[0.06] p-5 shadow-2xl shadow-accent-primary/10 backdrop-blur-xl sm:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
