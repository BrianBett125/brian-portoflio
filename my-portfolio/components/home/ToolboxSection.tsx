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
          <section className={styles.toolGroup} key={group.title} aria-labelledby={`tool-group-${group.title}`}>
            <h3 id={`tool-group-${group.title}`}>{group.title}</h3>
            <div className={styles.toolList}>
              {group.tools.map((tool) => tool.projectSlugs.length > 0 ? (
                <a
                  className={styles.toolButton}
                  key={tool.name}
                  href="#work"
                  data-projects={tool.projectSlugs.join(" ")}
                  aria-label={`See ${tool.name} in ${tool.projectTitles.join(", ")}`}
                >
                  {tool.name}
                </a>
              ) : <span className={styles.toolStatic} key={tool.name}>{tool.name}</span>)}
            </div>
          </section>
        ))}
      </div>
      <div className={styles.integrationBlock}>
        <h3>Integrations listed in my experience</h3>
        <p>{integrations.map((integration) => `${integration.name} · ${integration.detail}`).join("; ")}</p>
      </div>
    </section>
  );
}
