import 'server-only';

import { defineLive, type StrictDefinedFetchType } from 'next-sanity/live';

import { client } from './client';

/**
 * Sanity Live for Cache Components.
 * `sanityFetch` tags results and `<SanityLive />` (mounted in the root layout)
 * revalidates those tags when content is published — no webhooks needed.
 *
 * `SANITY_API_READ_TOKEN` is optional until draft mode / visual editing is
 * added; without it only published content is fetched.
 */
const token = process.env.SANITY_API_READ_TOKEN;

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: token || false,
  browserToken: token || false,
  strict: true,
});

/**
 * The app's single `'use cache'` boundary for Sanity data. Call this from
 * Server Components with a query from `src/sanity/queries`:
 *
 * @example
 * const { data } = await cachedSanity({ query: SETTINGS_QUERY, perspective: 'published', stega: false });
 */
export const cachedSanity: StrictDefinedFetchType = async (options) => {
  'use cache';
  return sanityFetch(options);
};
