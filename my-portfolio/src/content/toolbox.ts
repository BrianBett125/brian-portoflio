import { isPublishedProject, projects } from "@/src/content/projects";

export type ProjectToolEvidence = {
  projectSlug: string;
  tool: string;
};

/** Tool-to-project links derive only from each public project's recorded stack. */
export const projectToolEvidence: readonly ProjectToolEvidence[] = projects
  .filter(isPublishedProject)
  .flatMap((project) => project.techStack.map((tool) => ({ projectSlug: project.slug, tool })));

function normalizeToolName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+\d+(?:\.\d+)*$/, "");
}

export function getProjectSlugsUsingTool(tool: string): string[] {
  const normalized = normalizeToolName(tool);
  return [...new Set(
    projectToolEvidence
      .filter((entry) => normalizeToolName(entry.tool) === normalized)
      .map((entry) => entry.projectSlug),
  )];
}
