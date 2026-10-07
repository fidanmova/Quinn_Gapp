/**
 * GROQ queries — the only place queries are written.
 *
 * Conventions:
 * - Wrap every query in `defineQuery` (from 'next-sanity') so Sanity TypeGen
 *   (`npm run typegen`) generates its result type into `src/sanity/types.ts`.
 * - Name queries in SCREAMING_SNAKE_CASE ending in `_QUERY`, e.g. `POST_BY_SLUG_QUERY`.
 * - Group by domain in sibling files (e.g. `posts.ts`) and re-export them here.
 * - Fetch only via `cachedSanity` from '@/sanity/lib/live' in Server Components.
 */
export {};
