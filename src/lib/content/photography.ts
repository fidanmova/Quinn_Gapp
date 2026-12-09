import 'server-only';

import { placeholderHomePage } from '@/content/placeholder';
import { isSanityConfigured } from '@/sanity/env';
import { cachedSanity } from '@/sanity/lib/live';
import { PHOTO_COLLECTION_QUERY, PHOTO_COLLECTION_SLUGS_QUERY } from '@/sanity/queries';
import type { PhotoCollectionDetail } from '@/types/content';

import { toGallery, toMedia, toRichText } from './map';

/**
 * Photo collection pages. Sanity first; the placeholder collections (real
 * texts, sample photos) keep their pages until real ones are published.
 */
export async function getPhotoCollection(slug: string): Promise<PhotoCollectionDetail | undefined> {
  if (isSanityConfigured) {
    const { data } = await cachedSanity({
      query: PHOTO_COLLECTION_QUERY,
      params: { slug },
      perspective: 'published',
      stega: false,
    });
    const image = toMedia(data?.image);
    if (data && image) {
      return {
        id: data._id,
        title: data.title,
        slug: data.slug,
        href: `/photography/${data.slug}`,
        image: { ...image, alt: image.alt || data.title },
        caption: data.caption ?? undefined,
        details: data.details?.trim() || undefined,
        body: toRichText(data.body),
        gallery: toGallery(data.gallery, data.title),
      };
    }
  }

  const placeholder = placeholderHomePage.photography?.find((photo) => photo.slug === slug);
  return placeholder && { ...placeholder, body: [], gallery: [] };
}

/** Slugs to prerender: every published collection, plus placeholders while they're shown. */
export async function getPhotoCollectionSlugs(): Promise<string[]> {
  const fromSanity = isSanityConfigured
    ? ((
        await cachedSanity({
          query: PHOTO_COLLECTION_SLUGS_QUERY,
          perspective: 'published',
          stega: false,
        })
      ).data ?? [])
    : [];
  const placeholders = placeholderHomePage.photography?.map((photo) => photo.slug) ?? [];
  return [...new Set([...fromSanity, ...placeholders])];
}
