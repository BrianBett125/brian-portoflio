import HeroSection from "@/components/home/HeroSection";
import SelectedWorkSection from "@/components/home/SelectedWorkSection";
import RequestTrace from "@/components/RequestTrace";
import ExperienceSection from "@/components/home/ExperienceSection";
import EducationSection from "@/components/home/EducationSection";
import ToolboxSection from "@/components/home/ToolboxSection";
import StorySection from "@/components/home/StorySection";
import WritingSection from "@/components/home/WritingSection";
import GitHubActivity from "@/components/GitHubActivity";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import ContactSection from "@/components/home/ContactSection";
import { getSelectedWork, toolboxGroups, toolboxIntegrations } from "@/src/content/home";
import type { Post } from "@/lib/posts";
import type { GitHubRepoSummary } from "@/lib/github";
import styles from "@/components/home/HomeSections.module.css";

export default function PortfolioHome({
  posts = [],
  githubRepos = [],
}: {
  posts?: Post[];
  githubRepos?: GitHubRepoSummary[];
}) {
  return (
    <div className={`${styles.portfolioPage} w-full`}>
      <HeroSection />
      <SelectedWorkSection items={getSelectedWork()} />
      <section id="simulation" className={`page-container ${styles.section}`} aria-label="Backend request simulation">
        <RequestTrace />
      </section>
      <ExperienceSection />
      <EducationSection layout="experience" title="Education" />
      <ToolboxSection groups={toolboxGroups} integrations={toolboxIntegrations} />
      <StorySection />
      <WritingSection posts={posts} />
      <div className={`page-container ${styles.utilityDock}`}>
        <GitHubActivity repos={githubRepos} />
        <InteractiveTerminal />
      </div>
      <ContactSection />
    </div>
  );
}
