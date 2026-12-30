import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { GeistSans } from "geist/font/sans";
import { Montserrat } from "next/font/google";
import "./globals.css";
import PortfolioNav from "@/components/PortfolioNav";
import PortfolioFooter from "@/components/PortfolioFooter";
import { Toaster } from "@/components/ui/toaster";
import { Providers } from "@/components/Providers";
import { getMetadataBase, getSiteUrl } from "@/lib/site-url";
import CursorGlow from "@/components/CursorGlow";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import MotionEffects from "@/components/MotionEffects";
import { getAllPosts } from "@/lib/posts";
import { getProjects } from "@/lib/projects";

// Display font for the connected-platforms heading: matches the reference site's Montserrat 900.
const displayFont = Montserrat({
  subsets: ["latin"],
  weight: ["900"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "Brian Bett – Portfolio",
    template: "%s | Brian Bett",
  },
  description:
    "Portfolio of Brian Bett Kipkoech, a Nairobi-based software engineer working across Java, Spring Boot, Python, Django, full-stack applications, and production systems.",
  keywords: [
    "Brian Bett",
    "Software Engineer",
    "Java",
    "Spring Boot",
    "Python",
    "Django",
    "REST APIs",
    "Backend Development",
    "PostgreSQL",
    "TypeScript",
  ],
  openGraph: {
    title: "Brian Bett – Portfolio",
    description:
      "Backend and full-stack software engineering by Brian Bett Kipkoech, based in Nairobi, Kenya.",
    url: getSiteUrl(),
    siteName: "Brian Bett – Portfolio",
    images: ["/opengraph-image"],
    locale: "en-KE",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: "Brian Bett - Software Engineer",
    description:
      "Java, Spring Boot, Python, Django, PostgreSQL, and production software systems.",
    card: "summary_large_image",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/favicon.png", type: "image/png", sizes: "64x64" },
    ],
    shortcut: "/favicon.png",
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#07111f",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [posts, projects] = await Promise.all([getAllPosts(), getProjects()]);
  const searchEntries = [
    ...projects.map((project) => ({
      label: project.title,
      href: `/projects/${project.slug}`,
      keywords: `${project.description} ${project.category} ${project.techStack.join(" ")}`,
      type: "Project" as const,
    })),
    ...posts.map((post) => ({
      label: post.title,
      href: `/blog/${post.slug}`,
      keywords: `${post.description} ${post.tags.join(" ")}`,
      type: "Article" as const,
    })),
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${getSiteUrl()}/#person`,
        name: "Brian Bett Kipkoech",
        url: getSiteUrl(),
        jobTitle: "Software Engineer",
        knowsAbout: [
          "Software Engineering",
          "Java",
          "Spring Boot",
          "Python",
          "Django",
          "REST APIs",
          "Backend Development",
          "TypeScript",
          "React",
          "Next.js",
          "PostgreSQL",
          "Docker",
        ],
        sameAs: [
          "https://github.com/BrianBett125",
          "https://linkedin.com/in/brian-bett-kipkoech",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${getSiteUrl()}/#website`,
        name: "Brian Bett Portfolio",
        url: getSiteUrl(),
        author: {
          "@id": `${getSiteUrl()}/#person`,
        },
      },
    ],
  };

  return (
    <html lang="en" className={`dark ${displayFont.variable}`} suppressHydrationWarning>
      <body className={`${GeistSans.className} antialiased`}>
        <Script id="theme-init" strategy="beforeInteractive">
          {`(function(){var d=document.documentElement;d.classList.remove('light');d.classList.add('dark');d.dataset.theme='dark';d.style.colorScheme='dark';try{localStorage.setItem('theme','dark')}catch(e){}})();`}
        </Script>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Script
          id="site-identity-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers searchEntries={searchEntries}>
          <ScrollProgress />
          <CursorGlow />
          <MotionEffects />
          <PortfolioNav />
          <main id="main-content" tabIndex={-1} className="flex flex-col items-center py-8 sm:py-12 lg:py-16">
            {children}
          </main>
          <PortfolioFooter />
          <BackToTop />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
