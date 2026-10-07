import { createClient } from 'next-sanity';

import { apiVersion, dataset, projectId, studioBasePath } from '@/sanity/env';

/**
 * Base Sanity client (published content, CDN, no token).
 * Don't call `client.fetch` from components — use `cachedSanity` from `./live`,
 * which handles caching, tags and live revalidation.
 */
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: 'published',
  stega: { studioUrl: studioBasePath },
});
