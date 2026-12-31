/** Authored portfolio copy stays inside these lengths. Worst-case fixtures may exceed them on purpose. */
export const CONTENT_LIMITS = {
  name: 80,
  title: 160,
  label: 80,
  sentence: 240,
  paragraph: 600,
  url: 300,
  alt: 240,
} as const;
