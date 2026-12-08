import 'server-only';

import { urlFor } from '@/sanity/lib/image';
import type { HOME_PAGE_QUERY_RESULT } from '@/sanity/types';
import type { Exhibition, Link, Media } from '@/types/content';
import { exhibitionStatus } from '@/utils/exhibition';

/**
 * Sanity → view-model mappers. Every nullable CMS value is resolved here so
 * components receive complete, render-ready props.
 */

/**
 * Every image in the queries uses `IMAGE_FIELDS`, so they share this shape.
 * Alt text is optional on gallery images (empty → the caller supplies one).
 */
type SanityImage =
  | (Omit<NonNullable<HOME_PAGE_QUERY_RESULT>['hero']['image'], 'alt'> & { alt?: string | null })
  | null;

type SanityExhibitionCard = NonNullable<HOME_PAGE_QUERY_RESULT>['exhibitions'][number];

export function toMedia(image: SanityImage | undefined): Media | undefined {
  if (!image?.asset) return undefined;
  const { hotspot, asset, crop } = image;
  const dimensions = asset.metadata?.dimensions;
  // Visible size after the editor's crop (crop values are fractions trimmed from each side).
  const width = dimensions?.width
    ? Math.round(dimensions.width * (1 - (crop?.left ?? 0) - (crop?.right ?? 0)))
    : undefined;
  const height = dimensions?.height
    ? Math.round(dimensions.height * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0)))
    : undefined;
  return {
    // `urlFor` applies the editor's crop; Next.js handles resizing and formats.
    src: urlFor({ asset, crop: image.crop ?? undefined, hotspot: hotspot ?? undefined }).url(),
    alt: image.alt ?? '',
    blurDataURL: asset.metadata?.lqip ?? undefined,
    objectPosition:
      hotspot?.x !== undefined && hotspot.y !== undefined
        ? `${Math.round(hotspot.x * 100)}% ${Math.round(hotspot.y * 100)}%`
        : undefined,
    width,
    height,
  };
}

export function toLink(link: { label: string; href: string } | null | undefined): Link | undefined {
  return link ? { label: link.label, href: link.href } : undefined;
}

export function toLinks(links: { label: string; href: string }[] | null | undefined): Link[] {
  return links?.map((link) => ({ label: link.label, href: link.href })) ?? [];
}

/** Exhibition card data; `today` (YYYY-MM-DD) derives the status. */
export function toExhibition(
  exhibition: SanityExhibitionCard,
  today: string,
): Exhibition | undefined {
  const image = toMedia(exhibition.image);
  if (!image) return undefined;
  const endDate = exhibition.endDate ?? undefined;
  return {
    id: exhibition._id,
    title: exhibition.title,
    slug: exhibition.slug,
    href: `/exhibition/${exhibition.slug}`,
    // Trim so stray spaces typed in the Studio don't show ("Fux , Hamburg").
    venue: exhibition.venue?.trim() || undefined,
    city: exhibition.city?.trim() || undefined,
    startDate: exhibition.startDate,
    endDate,
    status: exhibitionStatus(exhibition.startDate, endDate, today),
    excerpt: exhibition.excerpt ?? undefined,
    image,
  };
}

/** Drops `undefined` entries left by mappers that skip incomplete documents. */
export function compact<T>(items: (T | undefined)[] | null | undefined): T[] {
  return (items ?? []).filter((item): item is T => item !== undefined);
}
