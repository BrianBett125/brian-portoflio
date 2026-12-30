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
  radiiPx: [8, 16] as const,
} as const;
