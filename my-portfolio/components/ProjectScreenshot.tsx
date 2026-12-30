import Image from "next/image";
import type { Project } from "@/lib/projects";
import styles from "./ProjectScreenshot.module.css";

type ProjectScreenshotProps = {
  screenshots: NonNullable<Project["screenshots"]>;
  sizes: string;
  className?: string;
  viewTransitionName?: string;
};

export default function ProjectScreenshot({ screenshots, sizes, className, viewTransitionName }: ProjectScreenshotProps) {
  const frameClassName = [styles.frame, className].filter(Boolean).join(" ");

  return (
    <span className={frameClassName}>
      <Image
        className={styles.desktop}
        src={screenshots.desktop}
        alt={screenshots.alt}
        width={1440}
        height={900}
        sizes={sizes}
        unoptimized
        loading="lazy"
        style={viewTransitionName ? { viewTransitionName } : undefined}
      />
      <Image
        className={styles.mobile}
        src={screenshots.mobile}
        alt={screenshots.alt}
        width={390}
        height={844}
        sizes={sizes}
        unoptimized
        loading="lazy"
        style={viewTransitionName ? { viewTransitionName } : undefined}
      />
    </span>
  );
}
