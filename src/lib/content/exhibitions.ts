import 'server-only';

import { placeholderExhibitions } from '@/content/placeholder';
import { isSanityConfigured } from '@/sanity/env';
import { cachedSanity } from '@/sanity/lib/live';
import { EXHIBITION_QUERY, EXHIBITION_SLUGS_QUERY } from '@/sanity/queries';
import type { ExhibitionDetail } from '@/types/content';
import { exhibitionStatus } from '@/utils/exhibition';

import { compact, toExhibition, toMedia } from './map';
import { getToday } from './today';

/**
 * Exhibition pages. Sanity first; the placeholder exhibitions keep their
 * pages until real ones are published (delete with `src/content/placeholder`).
 */
export async function getExhibition(slug: string): Promise<ExhibitionDetail | undefined> {
  const today = await getToday();

  if (isSanityConfigured) {
    const { data } = await cachedSanity({
      query: EXHIBITION_QUERY,
      params: { slug },
      perspective: 'published',
      stega: false,
    });
    const card = data ? toExhibition(data, today) : undefined;
    if (data && card) {
      return {
        ...card,
        body: compact(
          data.body?.map((block) => {
            if (block._type !== 'mediaImage') return block;
            const media = toMedia(block);
            return media ? { _type: 'richTextImage' as const, _key: block._key, media } : undefined;
          }),
        ),
        gallery: compact(
          data.gallery?.map((image) => {
            const media = toMedia(image);
            return media ? { ...media, id: image._key } : undefined;
          }),
        ),
      };
    }
  }

  const placeholder = placeholderExhibitions.find((exhibition) => exhibition.slug === slug);
  return placeholder
    ? {
        ...placeholder,
        status: exhibitionStatus(placeholder.startDate, placeholder.endDate, today),
      }
    : undefined;
}

/** Slugs to prerender: every published exhibition, plus placeholders while they're shown. */
export async function getExhibitionSlugs(): Promise<string[]> {
  const fromSanity = isSanityConfigured
    ? ((
        await cachedSanity({
          query: EXHIBITION_SLUGS_QUERY,
          perspective: 'published',
          stega: false,
        })
      ).data ?? [])
    : [];
  return [
    ...new Set([...fromSanity, ...placeholderExhibitions.map((exhibition) => exhibition.slug)]),
  ];
}
