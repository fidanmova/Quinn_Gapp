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

/**
 * Client palette — 75% Porcelain, 20% Carbon, 5% Electric Lime.
 * Lime is unreadable on Porcelain (1.2:1), so it is only ever used on Carbon
 * or as a fill behind Carbon text (12.7:1). The tone-aware `accent`
 * (MUI `secondary`) handles this automatically: Electric Lime in dark
 * sections, Deep Lime (5.6:1 on Porcelain) for lines and text in light ones.
 */
export const brand = {
  /** Carbon — dark sections and text. */
  ink: '#17191D',
  /** Porcelain — the main background. */
  paper: '#E8EBED',
  /** Slightly deeper Porcelain for alternating sections. */
  stone: '#DCE0E3',
  /** Electric Lime — accents on Carbon, or fills with Carbon text. */
  lime: '#D0E64B',
  /** Deep Lime — the same hue, dark enough for lines and text on Porcelain. */
  limeDeep: '#55620C',
} as const;

export const palette = {
  light: {
    primary: { main: brand.ink, light: '#2C3036', dark: '#0E0F12', contrastText: brand.paper },
    // Electric Lime would vanish on Porcelain (1.2:1), so light sections use Deep Lime.
    secondary: {
      main: brand.limeDeep,
      light: '#6B7A12',
      dark: '#454F0A',
      contrastText: brand.paper,
    },
    error: { main: '#B42318', light: '#D92D20', dark: '#912018', contrastText: brand.paper },
    warning: { main: '#93370D', light: '#B54708', dark: '#7A2E0E', contrastText: brand.paper },
    info: { main: '#1849A9', light: '#2E5FC2', dark: '#123883', contrastText: brand.paper },
    success: { main: '#067647', light: '#078A52', dark: '#05603A', contrastText: brand.paper },
    background: { default: brand.paper, paper: brand.stone },
    text: { primary: brand.ink, secondary: '#4B5058', disabled: '#8E949B' },
    divider: '#C5CACE',
  },
  dark: {
    primary: { main: brand.paper, light: '#F4F6F7', dark: '#CDD2D5', contrastText: brand.ink },
    secondary: { main: brand.lime, light: '#DDEE7A', dark: '#B8CE2E', contrastText: brand.ink },
    error: { main: '#F97066', light: '#FDA29B', dark: '#F04438', contrastText: brand.ink },
    warning: { main: '#FDB022', light: '#FEC84B', dark: '#F79009', contrastText: brand.ink },
    info: { main: '#84ADFF', light: '#B2CCFF', dark: '#528BFF', contrastText: brand.ink },
    success: { main: '#47CD89', light: '#75E0A7', dark: '#17B26A', contrastText: brand.ink },
    background: { default: brand.ink, paper: '#202328' },
    text: { primary: brand.paper, secondary: '#A3A8AF', disabled: '#5A5F66' },
    divider: '#34383E',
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
  xs: '0 1px 2px 0 rgb(23 25 29 / 0.06)',
  sm: '0 2px 8px -2px rgb(23 25 29 / 0.10)',
  md: '0 8px 24px -8px rgb(23 25 29 / 0.14)',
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
