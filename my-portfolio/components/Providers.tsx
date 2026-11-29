"use client";

import { ThemeProvider } from "@/components/ThemeProvider";
import { Analytics } from "@vercel/analytics/next";
import { MotionConfig } from "framer-motion";
import CommandPalette from "@/components/CommandPalette";

export type SearchEntry = {
  label: string;
  href: string;
  keywords: string;
  type: "Project" | "Article";
};

export function Providers({ children, searchEntries = [] }: { children: React.ReactNode; searchEntries?: SearchEntry[] }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        {children}
        {process.env.VERCEL && <Analytics />}
        <CommandPalette searchEntries={searchEntries} />
      </ThemeProvider>
    </MotionConfig>
  );
}
