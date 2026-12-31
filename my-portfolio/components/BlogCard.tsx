"use client";

import Link from "next/link";
import type { Post } from "@/lib/posts";
import { usePlausible } from "next-plausible";
import styles from "./BlogCard.module.css";

export default function BlogCard({ post }: { post: Post }) {
  const plausible = usePlausible();
  const trackClick = () => plausible("Blog Post Click", { props: { title: post.title } });
  const date = post.date ? new Date(post.date).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" }) : undefined;

  return (
    <article className={`ui-card ${styles.card}`}>
      <div className={styles.meta}>
        {date && <time dateTime={post.date}>{date}</time>}
        <span>{post.readingTime} min read</span>
      </div>
      <h2><Link href={`/blog/${post.slug}`} onClick={trackClick}>{post.title}</Link></h2>
      {post.description && <p className={styles.description}>{post.description}</p>}
      {post.tags.length > 0 && <div className={styles.tags}>
        {post.tags.map((tag) => <Link className="ui-chip ui-chip-interactive" key={tag} href={`/blog/tags/${encodeURIComponent(tag)}`}>{tag}</Link>)}
      </div>}
      <Link className={`ui-link ${styles.readLink}`} href={`/blog/${post.slug}`} onClick={trackClick}>Read article →</Link>
    </article>
  );
}
