import Link from "next/link";
import Image from "next/image";
import { homeCopy } from "@/src/content/home-copy";
import type { toolboxGroups, toolboxIntegrations } from "@/src/content/home";
import TechnologyBadge from "@/components/TechnologyBadge";
import SpotlightCard from "@/components/SpotlightCard";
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
    <section id="toolbox" className={`page-container ${styles.section}`} aria-labelledby="toolbox-title">
      <header className={styles.heading}>
        <p className={styles.sectionEyebrow}>04 / Capabilities</p>
        <h2 id="toolbox-title" className="section-title">{homeCopy.toolboxTitle}</h2>
        <p>{homeCopy.toolboxDescription}</p>
      </header>
      <div className={styles.toolLayout}>
        {groups.map((group) => (
          <details className={styles.toolGroup} key={group.title} open={group.expandedByDefault}>
            <summary>{group.title}</summary>
            <div className={styles.toolList}>
              {group.tools.map((tool) => tool.projects.length > 0 || tool.roles.length > 0 ? (
                <details className={styles.toolRelationship} key={tool.name}>
                  <summary className={styles.toolButton} aria-label={`${tool.name}, see documented work using this tool`}>
                    <TechnologyBadge name={tool.name} plain />
                  </summary>
                  <nav className={styles.toolRelatedProjects} aria-label={`Documented work using ${tool.name}`}>
                    <span className={styles.toolRelationLabel}>Recorded in</span>
                    {tool.projects.map((project) => (
                      <Link href={`/projects/${project.slug}`} key={project.slug}>{project.title}</Link>
                    ))}
                    {tool.roles.map((role) => (
                      <Link href={role.href} key={`${role.company}-${role.role}`}>{role.role} · {role.company}</Link>
                    ))}
                  </nav>
                </details>
              ) : <span className={styles.toolStatic} key={tool.name}><TechnologyBadge name={tool.name} plain /></span>)}
            </div>
          </details>
        ))}
      </div>
      <section id="integrations" className={styles.integrationBlock} aria-labelledby="integrations-title">
        <div className={styles.integrationHeading}>
          <div>
            <h2 id="integrations-title" className="section-title">Integrations</h2>
            <p className={styles.integrationNote}>Services and platforms integrated across Brian’s work. Any project reference is scoped to that entry; no partnership or endorsement is implied.</p>
          </div>
        </div>
        <ul className={styles.integrationGrid} aria-label="Third-party services documented in project work">
          {integrations.map((integration) => (
            <SpotlightCard as="li" className={`ui-card ${styles.integrationCard}`} data-integration-name={integration.name} key={integration.name}>
              <div className={styles.integrationIdentity}>
                {integration.logo ? (
                  <Image
                    className={`${styles.integrationLogo}${integration.name === "Google OAuth" ? ` ${styles.googleIntegrationLogo}` : ""}${integration.name === "GitHub OAuth" ? ` ${styles.githubIntegrationLogo}` : ""}${integration.name === "M-Pesa" ? ` ${styles.mpesaIntegrationLogo}` : ""}${integration.name === "KRA" ? ` ${styles.kraIntegrationLogo}` : ""}${integration.name === "MikroTik" ? ` ${styles.mikroTikIntegrationLogo}` : ""}${integration.name === "FreeRADIUS" ? ` ${styles.freeRadiusIntegrationLogo}` : ""}`}
                    src={integration.logo}
                    alt=""
                    width={40}
                    height={40}
                  />
                ) : null}
                <span className={styles.integrationName}>{integration.name}</span>
              </div>
              <span className={styles.integrationCategory}>{integration.category}</span>
              <span className={styles.integrationDetail}>{integration.detail}</span>
              {integration.contextHref && integration.context ? (
                <Link className={styles.integrationContext} href={integration.contextHref}>{integration.context}</Link>
              ) : integration.context ? <span className={styles.integrationContext}>{integration.context}</span> : null}
            </SpotlightCard>
          ))}
        </ul>
      </section>
    </section>
  );
}
