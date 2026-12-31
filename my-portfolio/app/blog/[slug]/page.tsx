import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatPostDate } from "@/lib/format-post-date";
import { getAdjacentPosts, getAllPosts, getPostBySlug } from "@/lib/posts";
import { getCanonicalUrl, getSiteUrl } from "@/lib/site-url";
import ReadingProgress from "@/components/ReadingProgress";
import styles from "./BlogPost.module.css";

type BlogPostPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  const canonical = post.canonicalUrl ?? getCanonicalUrl(`/blog/${slug}`);
  const image = post.thumbnail ?? `/blog/${slug}/opengraph-image`;
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: canonical,
      publishedTime: post.date,
      tags: post.tags,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description, images: [image] },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const posts = await getAllPosts();
  const postIndex = posts.findIndex((post) => post.slug === slug);
  const post = posts[postIndex];
  if (!post) notFound();

  let MDXContent;
  try {
    MDXContent = (await import(`@/content/blog/${slug}.mdx`).catch(() => import(`@/content/blog/${slug}.md`))).default;
  } catch {
    notFound();
  }

  const { previous, next } = getAdjacentPosts(posts, slug);
  const canonical = post.canonicalUrl ?? getCanonicalUrl(`/blog/${slug}`);
  const image = post.thumbnail ? (post.thumbnail.startsWith("http") ? post.thumbnail : `${getSiteUrl()}${post.thumbnail}`) : undefined;
  const date = formatPostDate(post.date);

  return (
    <article className={styles.page}>
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        image: image ?? `${getSiteUrl()}/blog/${slug}/opengraph-image`,
        datePublished: post.date,
        author: { "@type": "Person", name: "Brian Bett Kipkoech", url: getSiteUrl() },
        publisher: { "@type": "Person", name: "Brian Bett Kipkoech", url: getSiteUrl() },
        keywords: post.tags,
        mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
      }) }} />
      <header className={styles.header}>
        <Link href="/blog" className={`ui-link ${styles.back}`}>← Writing</Link>
        {post.draft && <p className={styles.draft}>Draft preview</p>}
        <h1>{post.title}</h1>
        <p className={styles.description}>{post.description}</p>
        <div className={styles.meta}>
          {date && post.date && <time dateTime={post.date}>{date}</time>}{date && <span aria-hidden="true">·</span>}<span>{post.readingTime} min read</span>
          {post.tags.map((tag) => <Link key={tag} href={`/blog/tags/${encodeURIComponent(tag)}`}>{tag}</Link>)}
        </div>
      </header>

      {post.thumbnail && <div className={styles.thumbnail}><Image src={post.thumbnail} alt={post.title} width={1200} height={630} priority /></div>}

      <div className={`${styles.readingLayout} ${post.toc.length === 0 ? styles.readingLayoutFull : ""}`}>
        {post.toc.length > 0 && <nav aria-label="Table of contents" className={styles.toc}>
          <h2>On this page</h2>
          <ol>
            {post.toc.map((entry) => <li key={`${entry.id}-${entry.title}`} className={entry.depth === 3 ? styles.tocNested : undefined}><a href={`#${entry.id}`}>{entry.title}</a></li>)}
          </ol>
        </nav>}

        <div className={styles.articleBody}>
          <MDXContent />
        </div>
      </div>

      <nav aria-label="Post navigation" className={styles.postNavigation}>
        {previous ? <Link href={`/blog/${previous.slug}`}><span>Previous</span><strong>{previous.title}</strong></Link> : <span />}
        {next ? <Link href={`/blog/${next.slug}`}><span>Next</span><strong>{next.title}</strong></Link> : <span />}
      </nav>
    </article>
  );
}
