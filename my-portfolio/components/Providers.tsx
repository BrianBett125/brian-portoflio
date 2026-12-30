"use client";

import { Analytics } from "@vercel/analytics/next";
import { MotionConfig } from "framer-motion";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const CommandPalette = dynamic(() => import("@/components/CommandPalette"), { ssr: false });

export type SearchEntry = {
  label: string;
  href: string;
  keywords: string;
  type: "Project" | "Article";
};

export function Providers({ children, searchEntries = [] }: { children: React.ReactNode; searchEntries?: SearchEntry[] }) {
  const [paletteRequested, setPaletteRequested] = useState(false);

  useEffect(() => {
    if (paletteRequested) return;
    const requestPalette = (event: KeyboardEvent | Event) => {
      if (event instanceof KeyboardEvent) {
        if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
        event.preventDefault();
      }
      setPaletteRequested(true);
    };
    window.addEventListener("keydown", requestPalette);
    window.addEventListener("open-command-palette", requestPalette);
    return () => {
      window.removeEventListener("keydown", requestPalette);
      window.removeEventListener("open-command-palette", requestPalette);
    };
  }, [paletteRequested]);

  return (
    <MotionConfig reducedMotion="user">
      {children}
      {process.env.VERCEL && <Analytics />}
      {paletteRequested && <CommandPalette searchEntries={searchEntries} initialOpen />}
    </MotionConfig>
  );
}
