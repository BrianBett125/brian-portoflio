import Link from "next/link";
import { homeCopy } from "@/src/content/home-copy";
import type { toolboxGroups, toolboxIntegrations } from "@/src/content/home";
import styles from "./HomeSections.module.css";

type ToolboxGroups = typeof toolboxGroups;
type ToolboxIntegrations = typeof toolboxIntegrations;

export default function ToolboxSection({
  groups,
  integrations,
}: {
  groups: ToolboxGroups;
  integrations: ToolboxIntegrations;
}) {
  return (
    <section id="toolbox" className={styles.section} aria-labelledby="toolbox-title">
      <header className={styles.heading}>
        <h2 id="toolbox-title">{homeCopy.toolboxTitle}</h2>
        <p>{homeCopy.toolboxDescription}</p>
      </header>
      <div className={styles.toolLayout}>
        {groups.map((group) => (
          <details className={styles.toolGroup} key={group.title} open={group.expandedByDefault}>
            <summary>{group.title}</summary>
            <div className={styles.toolList}>
              {group.tools.map((tool) => tool.projectSlugs.length > 0 ? (
                <details className={styles.toolRelationship} key={tool.name}>
                  <summary className={styles.toolButton} aria-label={`${tool.name}, projects using this tool`}>
                    {tool.name}
                  </summary>
                  <div className={styles.toolRelatedProjects} aria-label={`Projects using ${tool.name}`}>
                    <span className={styles.toolRelationLabel}>Recorded in</span>
                    {tool.projectSlugs.map((slug, index) => (
                      <Link href={`/projects/${slug}`} key={slug}>{tool.projectTitles[index]}</Link>
                    ))}
                  </div>
                </details>
              ) : <span className={styles.toolStatic} key={tool.name}>{tool.name}</span>)}
            </div>
          </details>
        ))}
      </div>
      <div className={styles.integrationBlock}>
        <h3>Integrations listed in my experience</h3>
        <p>{integrations.map((integration) => `${integration.name} · ${integration.detail}`).join("; ")}</p>
      </div>
    </section>
  );
}
