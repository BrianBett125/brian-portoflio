import HeroSection from "@/components/home/HeroSection";
import SelectedWorkSection from "@/components/home/SelectedWorkSection";
import ExperienceSection from "@/components/home/ExperienceSection";
import EducationSection from "@/components/home/EducationSection";
import ToolboxSection from "@/components/home/ToolboxSection";
import StorySection from "@/components/home/StorySection";
import WritingSection from "@/components/home/WritingSection";
import ContactSection from "@/components/home/ContactSection";
import { getSelectedWork, toolboxGroups, toolboxIntegrations } from "@/src/content/home";
import type { Post } from "@/lib/posts";
import styles from "@/components/home/HomeSections.module.css";

export default function PortfolioHome({ posts = [] }: { posts?: Post[] }) {
  return (
    <div className={`${styles.portfolioPage} w-full`}>
      <HeroSection />
      <SelectedWorkSection items={getSelectedWork()} />
      <ExperienceSection />
      <EducationSection layout="experience" title="Education" />
      <ToolboxSection groups={toolboxGroups} integrations={toolboxIntegrations} />
      <StorySection />
      <WritingSection posts={posts} />
      <ContactSection />
    </div>
  );
}
