import type { Metadata } from "next";
import { isVerifiedProfileText, profile } from "@/src/content/profile";
import { getCanonicalUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Now",
  description: "What Brian Bett Kipkoech is focused on right now.",
  alternates: { canonical: getCanonicalUrl("/now") },
  openGraph: { title: "Now | Brian Bett Kipkoech", description: "What Brian Bett Kipkoech is focused on right now.", url: getCanonicalUrl("/now"), images: ["/opengraph-image"] },
};

export default function NowPage() {
  const items = [
    { label: "Current focus", value: profile.now.currentFocus },
    { label: "Learning", value: profile.now.learning },
    { label: "A current note", value: profile.now.note },
  ].filter((item) => isVerifiedProfileText(item.value));
  const updated = isVerifiedProfileText(profile.now.updated) ? profile.now.updated : null;
  return <section className="mx-auto w-full max-w-4xl px-4 py-12 sm:px-6 lg:py-20">
    <h1 className="text-4xl font-black text-foreground sm:text-6xl">What I’m focused on</h1>
    {updated && <p className="mt-4 text-sm text-foreground-secondary">Last updated: {updated}</p>}
    {items.length > 0 ? <div className="mt-8 grid gap-4">
      {items.map((item) => <article key={item.label} className="rounded-2xl border border-foreground/10 bg-background-secondary p-5 sm:p-7">
        <h2 className="text-lg font-bold text-foreground">{item.label}</h2>
        <p className="mt-2 text-base leading-8 text-foreground-secondary">{item.value}</p>
      </article>)}
    </div> : <p className="mt-8 max-w-2xl text-base leading-8 text-foreground-secondary">A current update will be published here when there is something verified to share.</p>}
  </section>;
}
