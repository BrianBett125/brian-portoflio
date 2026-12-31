export const motionTokens = {
  duration: {
    fast: 120,
    standard: 200,
    slow: 400,
  },
  easeOut: [0.16, 1, 0.3, 1] as const,
  spring: {
    type: "spring" as const,
    stiffness: 180,
    damping: 24,
    mass: 0.8,
  },
} as const;

export const layoutTokens = {
  columns: 12,
  spacingPx: 4,
  containerWideRem: 72.5,
  containerContentRem: 70,
  proseWidthCh: 68,
  pageGutter: "clamp(1.25rem, 4vw, 2.5rem)",
  sectionSpace: "clamp(4rem, 8vw, 7rem)",
  radiiPx: {
    control: 8,
    card: 16,
    feature: 24,
    pill: 999,
  },
} as const;

export const iconTokens = {
  system: "@heroicons/react",
  brandMarks: {
    github: "Simple Icons",
    linkedin: "LinkedIn approved [in] logo",
  },
  technologyMarks: {
    source: "Simple Icons and Devicon",
    assets: "Self-hosted brand-colour SVG marks in public/logos/technologies, sourced from the official Simple Icons CDN and Devicon",
    use: "Decorative marks are paired with visible technology names",
  },
  sizes: {
    compact: 16,
    standard: 24,
  },
  defaultStyle: "outline",
} as const;
