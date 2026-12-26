// Next.js and Resend brand in black and white, so they follow the theme's ink
const MONOCHROME = "rgb(var(--ink))";

export const techColors = {
  "Next.js": MONOCHROME,
  NestJS: "#E0234E",
  Supabase: "#3FCF8E",
  Drizzle: "#C5F74F",
  "TanStack Query": "#FF4154",
  Resend: MONOCHROME,
  Claude: "#D97757",
} as const;

export type Tech = keyof typeof techColors;
