/**
 * Design tokens — the single source of truth for the design system.
 *
 * Colors are consumed by the MUI theme (`src/lib/mui/theme.ts`), which emits
 * them as CSS variables (`--mui-palette-*`). Tailwind maps those variables to
 * utilities in `src/app/globals.css`, so both systems always resolve to the
 * same values, in light and dark mode.
 *
 * Static values Tailwind needs at build time — breakpoints, radii, font stacks
 * and easing curves — are mirrored by hand in the `@theme` blocks of
 * `globals.css`. Keep both in sync when changing them.
 */

export const palette = {
  light: {
    primary: { main: '#18181B', light: '#3F3F46', dark: '#09090B', contrastText: '#FAFAFA' },
    secondary: { main: '#4F46E5', light: '#6366F1', dark: '#4338CA', contrastText: '#FFFFFF' },
    error: { main: '#DC2626', light: '#EF4444', dark: '#B91C1C', contrastText: '#FFFFFF' },
    warning: { main: '#D97706', light: '#F59E0B', dark: '#B45309', contrastText: '#FFFFFF' },
    info: { main: '#2563EB', light: '#3B82F6', dark: '#1D4ED8', contrastText: '#FFFFFF' },
    success: { main: '#16A34A', light: '#22C55E', dark: '#15803D', contrastText: '#FFFFFF' },
    background: { default: '#FAFAF9', paper: '#FFFFFF' },
    text: { primary: '#18181B', secondary: '#52525B', disabled: '#A1A1AA' },
    divider: '#E4E4E7',
  },
  dark: {
    primary: { main: '#FAFAFA', light: '#FFFFFF', dark: '#D4D4D8', contrastText: '#09090B' },
    secondary: { main: '#818CF8', light: '#A5B4FC', dark: '#6366F1', contrastText: '#09090B' },
    error: { main: '#F87171', light: '#FCA5A5', dark: '#EF4444', contrastText: '#09090B' },
    warning: { main: '#FBBF24', light: '#FCD34D', dark: '#F59E0B', contrastText: '#09090B' },
    info: { main: '#60A5FA', light: '#93C5FD', dark: '#3B82F6', contrastText: '#09090B' },
    success: { main: '#4ADE80', light: '#86EFAC', dark: '#22C55E', contrastText: '#09090B' },
    background: { default: '#09090B', paper: '#131316' },
    text: { primary: '#FAFAFA', secondary: '#A1A1AA', disabled: '#52525B' },
    divider: '#27272A',
  },
} as const;

/** Min-widths in px. Mirrored in `globals.css` as `--breakpoint-*`. */
export const breakpoints = {
  xs: 0,
  sm: 600,
  md: 900,
  lg: 1200,
  xl: 1536,
} as const;

/** Base unit for MUI `theme.spacing()` (8px). Tailwind spacing uses 4px steps; both stay on a 4px grid. */
export const spacingUnit = 8;

/** Border radii in px. Exposed to Tailwind as `rounded-sm|md|lg|xl`. */
export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
} as const;

/** Soft, layered elevation scale. Exposed to Tailwind as `shadow-xs…xl` and used for MUI elevations 1–5+. */
export const shadows = {
  xs: '0 1px 2px 0 rgb(9 9 11 / 0.05)',
  sm: '0 1px 3px 0 rgb(9 9 11 / 0.08), 0 1px 2px -1px rgb(9 9 11 / 0.06)',
  md: '0 4px 12px -2px rgb(9 9 11 / 0.08), 0 2px 4px -2px rgb(9 9 11 / 0.05)',
  lg: '0 12px 32px -8px rgb(9 9 11 / 0.12), 0 4px 8px -4px rgb(9 9 11 / 0.06)',
  xl: '0 24px 64px -16px rgb(9 9 11 / 0.18), 0 8px 16px -8px rgb(9 9 11 / 0.08)',
} as const;

/** CSS variables set by `next/font` in the root layout. */
export const fontFamily = {
  sans: 'var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif',
  mono: 'var(--font-geist-mono), ui-monospace, SFMono-Regular, monospace',
} as const;

/**
 * Motion tokens shared by Motion (seconds) and GSAP (seconds).
 * Easing curves are cubic-bezier control points.
 */
export const motion = {
  duration: {
    fast: 0.15,
    base: 0.3,
    slow: 0.6,
    slower: 0.9,
  },
  ease: {
    standard: [0.4, 0, 0.2, 1],
    out: [0.16, 1, 0.3, 1],
    in: [0.7, 0, 0.84, 0],
    inOut: [0.65, 0, 0.35, 1],
  },
  /** Default travel distance (px) for entrance animations. */
  distance: 24,
  /** Default delay between staggered children (s). */
  stagger: 0.08,
} as const;
