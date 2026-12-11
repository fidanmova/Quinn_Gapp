/**
 * GROQ queries — the only place queries are written.
 *
 * Conventions:
 * - Wrap every query in `defineQuery` (from 'next-sanity') so Sanity TypeGen
 *   (`npm run typegen`) generates its result type into `src/sanity/types.ts`.
 * - Name queries in SCREAMING_SNAKE_CASE ending in `_QUERY`, e.g. `POST_BY_SLUG_QUERY`.
 * - Group by domain in sibling files and re-export them here; shared projections
 *   live in `fragments.ts`.
 * - Fetch only via `cachedSanity` from '@/sanity/lib/live', through the data
 *   layer in `src/lib/content`.
 */
export {
  DIGITAL_PRODUCT_QUERY,
  DIGITAL_PRODUCT_SLUGS_QUERY,
  DIGITAL_PRODUCTS_PAGE_QUERY,
} from './digitalProducts';
export { EXHIBITION_QUERY, EXHIBITION_SLUGS_QUERY, EXHIBITIONS_PAGE_QUERY } from './exhibitions';
export { HOME_PAGE_QUERY } from './home';
export { PHOTO_COLLECTION_QUERY, PHOTO_COLLECTION_SLUGS_QUERY } from './photography';
export { PUBLICATION_QUERY, PUBLICATION_SLUGS_QUERY } from './publications';
export { SITE_SETTINGS_QUERY } from './settings';
