import Image from "next/image";
import type { Project } from "@/lib/projects";
import styles from "./ProjectScreenshot.module.css";

type ProjectScreenshotProps = {
  screenshots: NonNullable<Project["screenshots"]>;
  sizes: string;
  className?: string;
  viewTransitionName?: string;
  mode?: "card" | "detail";
};

export default function ProjectScreenshot({ screenshots, sizes, className, viewTransitionName, mode = "card" }: ProjectScreenshotProps) {
  const frameClassName = [styles.gallery, mode === "card" ? styles.card : styles.detail, className].filter(Boolean).join(" ");

  return (
    <span className={frameClassName}>
      <span className={styles.desktopFrame}>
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
      </span>
      {mode === "detail" && <span className={styles.phoneFrame}>
        <Image
          className={styles.mobile}
          src={screenshots.mobile}
          alt={`${screenshots.alt} on a mobile screen`}
          width={390}
          height={844}
          sizes="(max-width: 720px) 30vw, 190px"
          unoptimized
          loading="lazy"
        />
      </span>}
    </span>
  );
}
