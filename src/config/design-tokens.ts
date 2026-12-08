/**
 * Design tokens — the single source of truth for the design system.
 *
 * Colors are consumed by the MUI theme (`src/lib/mui/theme.ts`), which emits
 * them as CSS variables (`--mui-palette-*`). Tailwind maps those variables to
 * utilities in `src/app/globals.css`, so both systems always resolve to the
 * same values.
 *
 * Light and dark are *section tones*, not a site-wide preference: any element
 * with the `light` or `dark` class re-scopes every color token beneath it
 * (see `Section`). The site defaults to light.
 *
 * Static values Tailwind needs at build time — breakpoints, font stacks, the
 * type scale and easing curves — are mirrored by hand in the `@theme` blocks
 * of `globals.css`. Keep both in sync when changing them.
 */

/** Tone-independent brand colors. */
export const brand = {
  ink: '#111111',
  paper: '#FFFFFF',
  stone: '#F2F1ED',
  /** Signature accent. Text on it must be `ink` (5.6:1); never white. */
  accent: '#FF4A1C',
} as const;

export const palette = {
  light: {
    primary: { main: brand.ink, light: '#2B2B2B', dark: '#000000', contrastText: brand.paper },
    secondary: { main: brand.accent, light: '#FF6E47', dark: '#E03A0E', contrastText: brand.ink },
    error: { main: '#C62828', light: '#E05252', dark: '#9F1D1D', contrastText: brand.paper },
    warning: { main: '#B45309', light: '#D97706', dark: '#92400E', contrastText: brand.paper },
    info: { main: '#1D4ED8', light: '#3B6EF0', dark: '#1E3A8A', contrastText: brand.paper },
    success: { main: '#15803D', light: '#22A04F', dark: '#166534', contrastText: brand.paper },
    background: { default: brand.paper, paper: brand.stone },
    text: { primary: brand.ink, secondary: '#5C5C58', disabled: '#A3A39E' },
    divider: '#D9D7D0',
  },
  dark: {
    primary: { main: brand.paper, light: '#FFFFFF', dark: '#E5E5E5', contrastText: brand.ink },
    secondary: { main: brand.accent, light: '#FF6E47', dark: '#E03A0E', contrastText: brand.ink },
    error: { main: '#F87171', light: '#FCA5A5', dark: '#EF4444', contrastText: brand.ink },
    warning: { main: '#FBBF24', light: '#FCD34D', dark: '#F59E0B', contrastText: brand.ink },
    info: { main: '#7AA2FF', light: '#A5C0FF', dark: '#4F7FF0', contrastText: brand.ink },
    success: { main: '#4ADE80', light: '#86EFAC', dark: '#22C55E', contrastText: brand.ink },
    background: { default: brand.ink, paper: '#1A1A1A' },
    text: { primary: brand.paper, secondary: '#A3A3A0', disabled: '#5C5C58' },
    divider: '#343432',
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

/**
 * Corner radii in px. The visual language is square: UI elements, images and
 * buttons use `none`. Small radii exist only for incidental details (focus rings, chips).
 */
export const radius = {
  none: 0,
  sm: 2,
  md: 4,
} as const;

/** Elevation is deliberately flat; hierarchy comes from tone and hairlines, not shadow. */
export const shadows = {
  xs: '0 1px 2px 0 rgb(17 17 17 / 0.06)',
  sm: '0 2px 8px -2px rgb(17 17 17 / 0.10)',
  md: '0 8px 24px -8px rgb(17 17 17 / 0.14)',
} as const;

/** CSS variables set by `next/font` in the root layout. */
export const fontFamily = {
  /** Body copy, labels, navigation (DIN-like grotesque). */
  sans: 'var(--font-barlow), ui-sans-serif, system-ui, sans-serif',
  /** Headlines, titles, quotes, numerals (high-contrast serif). */
  serif: 'var(--font-newsreader), ui-serif, Georgia, serif',
  /** Hero display only (condensed grotesque, used with `wdth` 62). */
  display: 'var(--font-archivo), ui-sans-serif, system-ui, sans-serif',
} as const;

/**
 * Motion tokens shared by Motion (seconds) and GSAP (seconds).
 * Easing curves are cubic-bezier control points.
 */
export const motion = {
  duration: {
    fast: 0.2,
    base: 0.5,
    slow: 0.9,
    slower: 1.2,
  },
  ease: {
    standard: [0.4, 0, 0.2, 1],
    out: [0.16, 1, 0.3, 1],
    in: [0.7, 0, 0.84, 0],
    inOut: [0.65, 0, 0.35, 1],
  },
  /** Default travel distance (px) for entrance animations. */
  distance: 32,
  /** Default delay between staggered children (s). */
  stagger: 0.08,
} as const;
