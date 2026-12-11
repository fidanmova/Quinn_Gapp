import 'server-only';

import { placeholderExhibitions, placeholderExhibitionsSection } from '@/content/placeholder';
import { isSanityConfigured } from '@/sanity/env';
import { cachedSanity } from '@/sanity/lib/live';
import { EXHIBITION_QUERY, EXHIBITION_SLUGS_QUERY, EXHIBITIONS_PAGE_QUERY } from '@/sanity/queries';
import type { ExhibitionDetail, ExhibitionsPage } from '@/types/content';
import { exhibitionStatus } from '@/utils/exhibition';

import { toEmbeddedLink } from './embed';
import { compact, toDownload, toExhibition, toGallery, toRichText } from './map';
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
        body: toRichText(data.body),
        posterPdf: toDownload(data.posterPdf, `${data.slug}-poster.pdf`),
        gallery: toGallery(data.gallery, data.title),
        links: await Promise.all((data.links ?? []).map(toEmbeddedLink)),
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

/**
 * All exhibitions page: heading/intro as on the home page section; every
 * exhibition newest first (placeholders until any are published).
 */
export async function getExhibitionsPage(): Promise<ExhibitionsPage> {
  const today = await getToday();
  const data = isSanityConfigured
    ? (
        await cachedSanity({
          query: EXHIBITIONS_PAGE_QUERY,
          perspective: 'published',
          stega: false,
        })
      ).data
    : undefined;
  const exhibitions = compact(
    data?.exhibitions.map((exhibition) => toExhibition(exhibition, today)),
  );

  return {
    heading: data?.page?.title || placeholderExhibitionsSection.heading,
    intro: data?.page?.intro || placeholderExhibitionsSection.intro,
    exhibitions: exhibitions.length
      ? exhibitions
      : placeholderExhibitions.map((exhibition) => ({
          ...exhibition,
          status: exhibitionStatus(exhibition.startDate, exhibition.endDate, today),
        })),
  };
}
