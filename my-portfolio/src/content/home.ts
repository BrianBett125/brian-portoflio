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
export const featuredCertifications = profile.certifications.slice(0, 3);
export const earlierCertifications = profile.certifications.slice(3);

export type HomeWorkItem =
  | { kind: "simulation"; project: Project }
  | { kind: "project"; project: Project };

export function getSelectedWork(): HomeWorkItem[] {
  const simulation = projects.find((project) => project.slug === "internet-billing-simulation");
  const publicProjects = selectedWorkSlugs.flatMap((slug) => {
    const project = getProjectBySlug(slug);
    return project ? [{ kind: "project" as const, project }] : [];
  });

  return [
    ...(simulation ? [{ kind: "simulation" as const, project: simulation }] : []),
    ...publicProjects,
  ];
}

export const toolboxGroups = skillGroups.map((group) => ({
  title: group.title,
  expandedByDefault: group.title === "Backend" || group.title === "Frontend",
  tools: group.tools.map((tool) => ({
    name: tool,
    projectSlugs: getProjectSlugsUsingTool(tool).filter((slug) => selectedWorkSlugs.includes(slug as typeof selectedWorkSlugs[number])),
    projectTitles: getProjectSlugsUsingTool(tool)
      .filter((slug) => selectedWorkSlugs.includes(slug as typeof selectedWorkSlugs[number]))
      .flatMap((slug) => {
        const project = projects.find((item) => item.slug === slug);
        return project ? [project.title] : [];
      }),
  })),
}));

export const toolboxIntegrations = profile.connectedPlatforms.map((platform) => ({
  name: platform.name,
  detail: platform.detail,
}));
