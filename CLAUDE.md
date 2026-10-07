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
- **Dark mode:** use semantic color classes. If you need a variant, Tailwind's `dark:` is tied to MUI's `.dark` class.
- **Motion:** `LazyMotion strict` is enabled, so use `m.*` from `motion/react-m` and never `motion.*`. For scroll entrances, use `<Reveal>` (`src/components/animations/Reveal.tsx`). `MotionConfig reducedMotion="user"` handles reduced motion globally.
- **GSAP:** import from `@/lib/animation/gsap`. Animate inside `useGSAP` and gate on `gsap.matchMedia(MOTION_QUERIES)`.
- **Sanity data:** write queries with `defineQuery` in `src/sanity/queries/`, then fetch in Server Components with `cachedSanity({ query, params, perspective: 'published', stega: false })`. Don't call `client.fetch` from components. Run `npm run typegen` after changing schemas or queries.
- **Sanity images:** `urlFor(image)` plus `Image` from `next-sanity/image`.
- **Schemas:** `defineType`/`defineField`. Put documents in `src/sanity/schemaTypes/documents/` and objects in `src/sanity/schemaTypes/objects/`, and register them in `schemaTypes/index.ts`.
- **Secrets:** only `NEXT_PUBLIC_*` variables reach the browser. `SANITY_API_READ_TOKEN` is server-only and is read in `src/sanity/lib/live.ts`, which imports `server-only`.

## Commands

`npm run dev`, `npm run build`, `npm run check` (typecheck + lint + format check), `npm run typegen`, `npm run format`.
