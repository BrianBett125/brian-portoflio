"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import styles from "./HomeSections.module.css";

export default function SignalReveal({
  children,
  className,
  variant = "calm",
  tilt = "left",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  variant?: "calm" | "plane";
  tilt?: "left" | "right";
  delay?: number;
}) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [motionReady, setMotionReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    if (typeof window.matchMedia !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    setMotionReady(true);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setVisible(true);
      observer.disconnect();
    }, { threshold: 0.14, rootMargin: "0px 0px -7% 0px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const revealStyle = delay > 0 ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  return (
    <div
      ref={elementRef}
      className={[styles.signalReveal, className].filter(Boolean).join(" ")}
      style={revealStyle}
      data-motion-ready={motionReady ? "true" : "false"}
      data-visible={visible ? "true" : "false"}
      data-variant={variant}
      data-tilt={tilt}
    >
      {children}
    </div>
  );
}
