import { profile } from "@/src/content/profile";
import { getProjectBySlug, projects, type Project } from "@/src/content/projects";
import { skillGroups } from "@/src/content/portfolio";
import { getProjectSlugsUsingTool } from "@/src/content/toolbox";
import { homeNavigation } from "@/src/content/home-copy";
export { homeCopy, homeNavigation } from "@/src/content/home-copy";
export const footerNavigation = [
  ...homeNavigation,
  { label: "All projects", href: "/projects", sectionId: "projects" },
  { label: "All writing", href: "/blog", sectionId: "blog" },
] as const;

export const selectedWorkSlugs = ["polling-app", "maarifa", "skillup", "nail-it"] as const;

export const storyPrinciples = [
  { title: "Understand the work.", detail: "Make users, constraints, and failure cases clear." },
  { title: "Verify what ships.", detail: "Test behavior and check the edge cases that matter." },
  { title: "Own the outcome.", detail: "Observe releases and leave systems ready to support." },
] as const;
const educationCredentialUrls = new Set(profile.education.map((item) => item.url));
const uniqueCertifications = profile.certifications.filter(
  (item) => !item.url || !educationCredentialUrls.has(item.url),
);
export const featuredCertifications = uniqueCertifications.slice(0, 4);
export const earlierCertifications = uniqueCertifications.slice(4);

export type HomeWorkItem = { kind: "project"; project: Project };

export function getSelectedWork(): HomeWorkItem[] {
  const publicProjects = selectedWorkSlugs.flatMap((slug) => {
    const project = getProjectBySlug(slug);
    return project ? [{ kind: "project" as const, project }] : [];
  });

  return publicProjects;
}

export const toolboxGroups = skillGroups.map((group) => ({
  title: group.title,
  expandedByDefault: group.title === "Backend" || group.title === "Frontend",
  tools: group.tools.map((tool) => ({
    name: tool,
    projects: getProjectSlugsUsingTool(tool)
      .flatMap((slug) => {
        const project = projects.find((item) => item.slug === slug);
        return project ? [{ slug: project.slug, title: project.title }] : [];
      }),
    roles: profile.experience
      .filter((role) => role.tools?.includes(tool))
      .map((role) => ({ company: role.company, role: role.role, href: `/#${role.anchorId ?? "experience"}` })),
  })),
}));

export const toolboxIntegrations = profile.connectedPlatforms.map((platform) => ({
  name: platform.name,
  category: platform.category,
  detail: platform.detail,
  context: platform.context,
  contextHref: platform.contextHref,
  logo: platform.logo,
}));
