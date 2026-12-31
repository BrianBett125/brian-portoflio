import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogCard from "@/components/BlogCard";
import { getAllPosts, getPostsByTag } from "@/lib/posts";
import { getCanonicalUrl } from "@/lib/site-url";
import styles from "@/app/blog/BlogIndex.module.css";

type TagPageProps = { params: Promise<{ tag: string }> };

export async function generateStaticParams() {
  const posts = await getAllPosts();
  const tags = new Set(posts.flatMap((post) => post.tags));
  return [...tags].map((tag) => ({ tag }));
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const canonical = getCanonicalUrl(`/blog/tags/${encodeURIComponent(decodedTag)}`);
  return {
    title: `Posts tagged ${decodedTag}`,
    description: `Engineering posts tagged ${decodedTag}.`,
    alternates: { canonical },
    openGraph: { title: `Posts tagged ${decodedTag}`, description: `Engineering posts tagged ${decodedTag}.`, url: canonical, images: ["/opengraph-image"] },
  };
}

export default async function BlogTagPage({ params }: TagPageProps) {
  const { tag } = await params;
  const posts = await getPostsByTag(tag);
  if (posts.length === 0) notFound();
  return <section className={styles.page}>
    <Link href="/blog" className={`ui-link ${styles.back}`}>← Writing</Link>
    <header className={styles.heading}><h1>{decodeURIComponent(tag)}</h1></header>
    <div className={styles.grid}>{posts.map((post) => <BlogCard key={post.slug} post={post} />)}</div>
  </section>;
}
