import Link from "next/link";
import { formatPostDate } from "@/lib/format-post-date";
import type { Post } from "@/lib/posts";
import { homeCopy } from "@/src/content/home";
import SignalReveal from "./SignalReveal";
import styles from "./HomeSections.module.css";

export default function WritingSection({ posts }: { posts: Post[] }) {
  return (
    <section id="writing" className={`page-container ${styles.section}`} aria-labelledby="writing-title">
      <header className={styles.heading}>
        <p className={styles.sectionEyebrow}>06 / Field notes</p>
        <h2 id="writing-title" className="section-title">{homeCopy.writingTitle}</h2>
        <p>{homeCopy.writingDescription}</p>
      </header>
      <SignalReveal className={styles.writingReveal}>
        <div className={styles.writingList}>
          {posts.slice(0, 3).map((post) => (
            <article className={styles.writingRow} key={post.slug}>
              <time className={styles.writingDate} dateTime={post.date}>{formatPostDate(post.date) ?? "Writing"}</time>
              <div>
                <h3 className={styles.writingTitle}><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
                <p className={styles.writingDescription}>{post.description}</p>
              </div>
              <Link className={styles.writingLink} href={`/blog/${post.slug}`}>Read</Link>
            </article>
          ))}
        </div>
      </SignalReveal>
      <Link className={styles.writingArchiveLink} href="/blog">Browse all writing <span aria-hidden="true">↗</span></Link>
    </section>
  );
}
