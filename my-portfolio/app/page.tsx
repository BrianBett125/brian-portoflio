import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";
import { getAllPosts } from "@/lib/posts";
import { getPublicGitHubRepos } from "@/lib/github";
import { profile } from "@/src/content/profile";
import PortfolioHome from "@/components/PortfolioHome";

export const generateMetadata = async (): Promise<Metadata> => {
  const canonical = getSiteUrl();
  return {
    title: "Brian Bett Kipkoech · Software Engineer",
    description:
      "Brian Bett Kipkoech is a Nairobi-based software engineer building backend and full-stack applications with Java, Spring Boot, Python, Django, and PostgreSQL.",
    alternates: { canonical },
    openGraph: {
      title: "Brian Bett Kipkoech · Software Engineer",
      description: profile.valueStatement,
      url: getSiteUrl(),
      images: ["/opengraph-image"],
      siteName: "Brian Bett Portfolio",
      locale: "en_KE",
      type: "website",
    },
  };
};

export default async function Home() {
  const [allPosts, githubRepos] = await Promise.all([
    getAllPosts(),
    getPublicGitHubRepos(4),
  ]);
  const posts = allPosts.slice(0, 3);

  return <PortfolioHome posts={posts} githubRepos={githubRepos} />;
}
