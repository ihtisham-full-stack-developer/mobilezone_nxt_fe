/**
 * MobileZone — Graphite Emerald theme
 *
 * Single place for brand colors, radii, and shadows.
 * CSS variables in globals.css stay in sync with these values
 * so Tailwind classes (bg-mz-accent, text-mz-muted, …) work too.
 *
 * Palette from Concept C design:
 *   Graphite slate sidebar + emerald accent + light workspace.
 */

export const colors = {
  // Brand
  primary: "#334155", // graphite slate — sidebar, dark UI
  accent: "#059669", // emerald — buttons, active states, branding
  accentHover: "#047857",
  accentSoft: "#ECFDF5", // pale emerald backgrounds / badges

  // Status
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#DC2626",

  // Surfaces
  background: "#F8FAFC", // main workspace
  backgroundDark: "#0F172A", // dark mode canvas
  card: "#FFFFFF",
  sidebar: "#334155",
  header: "#FFFFFF",

  // Text
  text: "#0F172A",
  muted: "#64748B",
  inverse: "#FFFFFF",

  // Lines
  border: "#E2E8F0",
  ring: "#059669",
} as const;

export const radii = {
  sm: "8px",
  md: "10px",
  lg: "12px",
  xl: "16px",
  full: "9999px",
} as const;

export const shadows = {
  card: "0 10px 40px -12px rgb(15 23 42 / 0.12)",
  sm: "0 1px 2px rgb(15 23 42 / 0.06)",
} as const;

export const fonts = {
  sans: "Inter, system-ui, sans-serif",
} as const;
