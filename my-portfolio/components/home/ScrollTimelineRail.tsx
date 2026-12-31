"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import styles from "./HomeSections.module.css";

export default function ScrollTimelineRail({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 35%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className={styles.timelineRailWrap}>
      {!reducedMotion && (
        <span className={styles.timelineRailTrack} aria-hidden="true">
          <motion.span className={styles.timelineRailFill} style={{ scaleY }} />
        </span>
      )}
      {children}
    </div>
  );
}
