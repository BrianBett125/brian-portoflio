"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

export default function SpotlightCard({
  as = "div",
  className,
  children,
  ...rest
}: {
  as?: "div" | "li" | "article";
  className?: string;
  children: ReactNode;
  [key: string]: unknown;
}) {
  const frameRef = useRef<number | null>(null);
  const Tag = as;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch") return;
    const target = event.currentTarget;
    const clientX = event.clientX;
    const clientY = event.clientY;
    if (!Number.isFinite(clientX) || !Number.isFinite(clientY)) return;

    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${Math.round(clientX - rect.left)}px`);
      target.style.setProperty("--my", `${Math.round(clientY - rect.top)}px`);
      frameRef.current = null;
    });
  };

  return (
    <Tag
      className={["spotlight-card", className].filter(Boolean).join(" ")}
      onPointerMove={handlePointerMove}
      {...rest}
    >
      {children}
    </Tag>
  );
}
