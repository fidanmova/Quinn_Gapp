# Project Engineering Rules

These rules apply to every coding request in this project, however small. The existing codebase is the source of truth. Optimize for correctness, maintainability, reuse, consistency, performance, security and accessibility, not for the amount of code written.

## Stack

Next.js (App Router), TypeScript, React, Tailwind CSS, Material UI, Sanity, Motion (Framer Motion), and GSAP only when genuinely needed. Don't introduce alternative frameworks or libraries. Check `package.json` before installing anything, and only add a dependency when it provides real value.

## Workflow

1. **Inspect first.** Before editing, read the relevant files, components, hooks, utilities, types, providers, config, Sanity schemas/queries, MUI theme, Tailwind config, animation utilities and dependencies. When a change spans several areas, inspect everything that depends on it.
2. **Think.** Work out behavior, affected files, dependencies, edge cases, responsiveness, accessibility and performance. For complex changes, briefly explain the approach before making major edits. For simple ones, do this internally.
3. **Implement** within the existing architecture.
4. **Verify.** Check that types, imports, rendering, routes and the build still work. Never claim something works without verifying it.
5. **Report** what changed, concisely.

## Interpreting requests

- **"Add X"** means integrate X into the existing architecture, not build it from scratch.
- **"Change X"** means change only what's necessary. No unrelated refactors or rewrites.
- **"Make it better"** means evaluate UX, UI, a11y, responsiveness, performance, code quality, architecture, animation and maintainability, then improve the relevant areas without rewriting everything.
- **Ambiguous:** ask a concise question if the answer would materially change the architecture or UX. Otherwise make the reasonable call and continue.

## Architecture and reuse

- Follow existing patterns. Never add a second pattern for something the project already does.
- Order of preference: extend an existing component, reuse a utility, reuse a hook, use a design token, and only then create something new. No `Button2`/`CustomButton`/`NewButton` duplicates.
- Don't rename, move or reorganize files without a reason. Don't create files for aesthetics; each file needs a clear responsibility. Prefer fewer well-designed files over fragmentation.

## Design system

- Use the existing colors, typography, spacing, radii, shadows, breakpoints, MUI theme and Tailwind tokens. No arbitrary colors or magic pixel values unless necessary.
- **Tailwind:** layout, grid/flex, spacing, responsive composition, page-level styling.
- **MUI:** complex interactive components such as forms, inputs, dialogs, menus and tables, or anything that relies on MUI behavior and accessibility.
- Don't style one element with three different systems.

## Animation

- Reuse existing animation utilities and components first. Use Motion for most UI animation and GSAP only when its capabilities are needed.
- Animations must be intentional, performant, work on mobile, not hinder usability, and respect `prefers-reduced-motion`.

## Next.js

- Prefer Server Components. Add `"use client"` only when the component truly needs client interactivity.
- Use server-side data fetching, metadata, loading/error/not-found states, `next/image`, and sensible route organization.

## Sanity

- Sanity is the source of truth for CMS content. Inspect existing schemas, GROQ queries and Sanity utilities before adding content structures, and reuse their patterns.
- Keep CMS/query logic in the data layer, not inside UI components.
- Give Sanity data clear, consistent TypeScript types.

## TypeScript

Use strong typing. Avoid `any`, unvalidated `unknown`, unnecessary assertions and duplicated interfaces. Prefer shared types.

## Quality defaults

- **Responsive:** design for mobile, tablet, desktop and large screens from the start.
- **Accessible:** semantic HTML, keyboard navigation, visible focus states, screen-reader support, ARIA where appropriate, color contrast, reduced motion.
- **Performant:** avoid unnecessary client components, re-renders, large client bundles, duplicate fetching, unoptimized images, heavy dependencies and excessive animation.

## Errors, honesty and security

- Don't hide errors. Find the root cause, explain it briefly, fix it, and verify the fix.
- No fake API responses, CMS data, auth, database logic, loading behavior or integrations unless mock/demo data is explicitly requested. If information is missing, say what's required.
- Never expose secrets, tokens, private Sanity credentials or private env vars, and never put server-only secrets in client components.

## Post-implementation checklist

Check each change against these questions: Does it fit the architecture? Is anything duplicated? Are there unnecessary dependencies? Are the types correct? Is it responsive and accessible? Does it follow the design and animation systems? Is existing functionality intact? Are imports valid? Are the server/client boundaries correct? Does it follow the Sanity patterns? Fix any issues before calling the task done.

## Communication

Be direct. Skip generic explanations of basic concepts. Keep responses small for small tasks, and explain the key architectural decisions for complex ones.

---

# Project Conventions (established in the foundation)

Read `AGENTS.md` too: this Next.js version differs from older training data, and its docs live in `node_modules/next/dist/docs/`.

## Versions

Next 16 (App Router, Turbopack, `cacheComponents` + `partialPrefetching` on), React 19, TypeScript 5 (strict + `noUncheckedIndexedAccess`), Tailwind 4 (CSS-first config, no `tailwind.config`), MUI 9, Motion 14 (`motion/react`), GSAP 3 + `@gsap/react`, Sanity 6 + next-sanity 13, ESLint 9 (flat config), Prettier 3.

## Where things live

- `src/config/design-tokens.ts`: the source of truth for colors, breakpoints, radii, shadows, fonts and motion.
- `src/config/site.ts`: site constants that aren't in the CMS.
- `src/lib/mui/theme.ts`: the MUI theme, built from the tokens. It uses CSS variables, light and dark `colorSchemes`, and `.dark`/`.light` classes on `<html>`.
- `src/app/globals.css`: the Tailwind theme. Colors map to MUI's `--mui-palette-*` variables. Tailwind's default palette is disabled, so use semantic classes like `bg-background`, `text-foreground`, `text-muted`, `bg-surface`, `border-divider`, `bg-primary` and `text-secondary`. Breakpoints, radii and easing curves are mirrored by hand from the tokens. The `container-page` utility is the page-width wrapper.
- `src/providers/AppProviders.tsx`: the single client provider tree (Emotion cache in `@layer mui`, ThemeProvider, MotionConfig, LazyMotion).
- `src/components/{ui,layout,sections,animations}`: components. One component per file, PascalCase, with named exports (no default exports outside `app/`).
- `src/hooks`, `src/utils`, `src/types`: shared hooks, pure helpers and shared types.
- `src/lib/animation/`: `variants.ts` (Motion variants) and `gsap.ts` (the only GSAP entry point).
- `src/sanity/`: `env.ts`, `lib/client.ts`, `lib/live.ts` (`cachedSanity`, `SanityLive`), `lib/image.ts` (`urlFor`), `queries/`, `schemaTypes/`, `structure.ts`, and `types.ts` (generated by `npm run typegen`, never edit it by hand).
- `sanity.config.ts` and `sanity.cli.ts` sit at the root. The Studio is embedded at `/studio`.

## Patterns

- **Styling:** Tailwind for layout, spacing and responsive composition; MUI for interactive components. Tailwind utilities override MUI because of the cascade-layer order `theme, base, mui, components, utilities`.
- **Links:** `next/link` is MUI's `LinkComponent`, so write `<Button href="/x">` and never `component={Link}` (it fails in Server Components).
- **Section tones:** light/dark are per-section, not a site preference (the site defaults to light). Wrap page sections in `<Section tone="light|dark|stone|accent">` (`src/components/ui/Section.tsx`); it applies MUI's `.light`/`.dark` scheme class so every token flips locally, and sets `data-header-tone` so the fixed header inverts over dark sections. Client palette (`brand` in design-tokens): Porcelain `#E8EBED` (light background), Carbon `#17191D` (dark sections/text), Electric Lime `#D0E64B`. Use semantic colors (`bg-background`, `text-foreground`, `text-muted`, `border-divider`, `text-accent`/`border-accent`). `accent` is tone-aware: Electric Lime on dark sections, Deep Lime `#55620C` on light ones (Electric Lime is 1.2:1 on Porcelain — never use it for text or lines on light backgrounds). Large lime areas and hover fills use `bg-lime` with `text-ink`.
- **Motion:** `LazyMotion strict` is enabled, so use `m.*` from `motion/react-m` and never `motion.*`. `MotionConfig reducedMotion="user"` handles reduced motion globally. Reuse the primitives in `src/components/animations/`: `Reveal` (fade-up, staggering), `TextReveal` (word masks), `ImageReveal` (frame sweep), `Parallax`, `CountUp`. Animate transforms/opacity only. For above-the-fold content use `trigger="mount"`, which runs on CSS keyframes (`animate-reveal-*` in globals.css) so it plays before hydration and works without JS.
- **Typography & layout:** fonts are Barlow (`font-sans`, body/labels), Newsreader (`font-serif`, headlines/titles/numerals) and Archivo condensed (`text-display`, hero only). Use the type tokens (`text-display`, `text-headline`, `text-headline-lg`, `text-title`, `text-title-sm`, `text-quote`, `text-stat`, `text-lead`, `text-body`, `text-label`) instead of raw sizes. Frame with `container-page`, rhythm with `section-y`, grids with `grid-editorial` (12 columns). Overlapping grid items need explicit `col-start-*` and `row-start-*`. Square corners, 1px hairlines, no shadows.
- **UI primitives:** `Cta` is the only button/link-button style (variants `outline`, `outline-ink` for the accent background, and `text`; `as="span"` inside cards that are links). `MediaImage` renders every content image (`fill` inside an aspect-ratio frame, plus `sizes`); `fit="contain"` shows the whole image (exhibition covers/posters), `ambient` adds the blurred copy + lime glow + fading lime lines around it (featured exhibition only). Use `EditorialCard` (image + eyebrow/title/meta/summary teaser, whole card links), `InsightCard`, `Eyebrow`, `RichText` (Portable Text renderer for `richText` fields) and `GalleryCarousel` (row of `GalleryItem`s — images, YouTube/Vimeo embeds via `toEmbedUrl`, uploaded video files — 3 visible on desktop, arrow buttons, native scroll-snap) rather than re-creating them. Gallery fields use `galleryImage` (alt optional; site falls back to "<title>, gallery image n") + `galleryVideo` items, with the `GalleryInput` Studio component (`src/sanity/components/`) adding a multi-select "Upload images…" button.
- **Content layer:** components receive view models from `src/types/content.ts`, built by `src/lib/content/` (`getHomePage`, `getSiteSettings`) from Sanity or, until Sanity is configured or the document is published, from `src/content/placeholder`. New CMS content means schema, query (`defineQuery`), `npm run typegen`, mapper in `src/lib/content`, then the component.
- **Navigation:** content-driven from Sanity (`siteSettings.navigation`, recursive `navItem`, max 3 levels — `MAX_NAV_DEPTH` + `NAV_ITEM_FRAGMENT`). Hidden items are filtered in GROQ; `toNavigationTree` maps to `NavItem`. `Header` → `DesktopNav` (dropdowns, ≥1200px) and `MobileMenu` (accordions) render any item with children as a dropdown — never hard-code menu entries or submenus in components. Links go through `NavItemLink`; active state through `src/utils/navigation.ts`.
- **Site sections:** `src/config/sections.ts` (`SITE_SECTIONS`) is the single list of sections. It drives the Studio folders (`src/sanity/structure.ts`: one folder per section with its page + entry collections), the initial navigation and `npm run seed`. Section landing pages share one `sectionPage` type with fixed IDs (`page-<key>`); entries use `exhibition`, `publication` and `film` built from `schemaTypes/fields.ts`. Sections with `inMenu: false` (Selected work) get a Studio folder but no menu item. The home page statement band reads its heading/text from `page-bio` (title/intro) and its button from `page-selected-work` (`cta`), each part falling back to `placeholderStatement`. Adding a section = add it to `SITE_SECTIONS` (+ its collections in `structure.ts`), then re-run `npm run seed`.
- **Exhibitions:** `exhibition` documents feed the home page section automatically (`HOME_PAGE_QUERY`: featured first via `coalesce(featured, false)`, then newest, max 5); its heading/intro come from the Exhibition folder's `page-exhibition`. Each has a page at `/exhibition/[slug]` (`getExhibition`, prerendered via `getExhibitionSlugs`). Status (current/upcoming/past) is derived from dates with `getToday()` (cached daily) — never store it. The menu item is the anchor `/#exhibition` (`EXHIBITIONS_ANCHOR`); anchor links count as active on `/exhibition/…`.
- **GSAP:** import from `@/lib/animation/gsap`. Animate inside `useGSAP` and gate on `gsap.matchMedia(MOTION_QUERIES)`.
- **Sanity data:** write queries with `defineQuery` in `src/sanity/queries/`, then fetch in Server Components with `cachedSanity({ query, params, perspective: 'published', stega: false })`. Don't call `client.fetch` from components. Run `npm run typegen` after changing schemas or queries.
- **Sanity images:** `urlFor(image)` plus `Image` from `next-sanity/image`.
- **Schemas:** `defineType`/`defineField`. Put documents in `src/sanity/schemaTypes/documents/` and objects in `src/sanity/schemaTypes/objects/`, and register them in `schemaTypes/index.ts`.
- **Secrets:** only `NEXT_PUBLIC_*` variables reach the browser. `SANITY_API_READ_TOKEN` is server-only and is read in `src/sanity/lib/live.ts`, which imports `server-only`.

## Commands

`npm run dev`, `npm run build`, `npm run check` (typecheck + lint + format check), `npm run typegen`, `npm run format`.
