import 'server-only';

import { isSanityConfigured } from '@/sanity/env';
import { cachedSanity } from '@/sanity/lib/live';
import { PHOTO_COLLECTION_QUERY, PHOTO_COLLECTION_SLUGS_QUERY } from '@/sanity/queries';
import type { PhotoCollectionDetail } from '@/types/content';

import { toGallery, toMedia, toRichText } from './map';

/**
 * Photography project pages, from Sanity only (no placeholder content).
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
        title: data.name,
        quote: data.quote?.trim() || undefined,
        slug: data.slug,
        href: `/photography/${data.slug}`,
        image: { ...image, alt: image.alt || data.name },
        caption: data.caption ?? undefined,
        body: toRichText(data.body),
        gallery: toGallery(data.gallery, data.name),
      };
    }
  }

  return undefined;
}

/** Slugs to prerender: every published project. */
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
  return fromSanity;
}
