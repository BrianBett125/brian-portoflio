import { getAllPosts } from "@/lib/posts";
import BlogCard from "@/components/BlogCard";
import { getCanonicalUrl } from "@/lib/site-url";
import styles from "./BlogIndex.module.css";

export const metadata = {
  title: "Blog",
  description:
    "Engineering essays by Brian Bett on AI, systems, backend architecture, and the future of work.",
  alternates: { canonical: getCanonicalUrl("/blog") },
  openGraph: {
    title: "Brian Bett - Blog",
    description:
      "Engineering essays by Brian Bett on AI, systems, backend architecture, and the future of work.",
    url: getCanonicalUrl("/blog"),
    images: ["/opengraph-image"],
    siteName: "Brian Bett Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <section className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.heading}>
          <div>
            <p className={styles.eyebrow}>Writing / Field notes</p>
            <h1>Writing</h1>
            <p className={styles.intro}>Essays on engineering judgment, systems thinking, and work in the age of AI.</p>
          </div>
          <p className={styles.count}><strong>{String(posts.length).padStart(2, "0")}</strong><span>published essays</span></p>
        </header>
        <div className={styles.grid}>
          {posts.map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} featured={index === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
