import 'server-only';

import { urlFor } from '@/sanity/lib/image';
import type { EXHIBITION_QUERY_RESULT, HOME_PAGE_QUERY_RESULT } from '@/sanity/types';
import type {
  DigitalProduct,
  Exhibition,
  FileDownload,
  GalleryItem,
  Link,
  Media,
  RichTextContent,
} from '@/types/content';
import { exhibitionStatus } from '@/utils/exhibition';
import { toEmbedUrl } from '@/utils/video';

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

type SanityDigitalProductCard = NonNullable<HOME_PAGE_QUERY_RESULT>['digitalProducts'][number];

/** `richText` fields project the same way in every query (see `EXHIBITION_QUERY`). */
type SanityRichText = NonNullable<EXHIBITION_QUERY_RESULT>['body'];

/** Galleries project the same way in every query (`GALLERY_FIELDS`). */
type SanityGallery = NonNullable<EXHIBITION_QUERY_RESULT>['gallery'];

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

/** Digital product card data. */
export function toDigitalProduct(product: SanityDigitalProductCard): DigitalProduct {
  return {
    id: product._id,
    title: product.title,
    slug: product.slug,
    href: `/digital-design/${product.slug}`,
    tagline: product.tagline?.trim() || undefined,
    excerpt: product.excerpt ?? undefined,
  };
}

/** Rich text blocks, with inline images resolved to the site's image model. */
export function toRichText(blocks: SanityRichText | null | undefined): RichTextContent {
  return compact(
    blocks?.map((block) => {
      if (block._type !== 'mediaImage') return block;
      const media = toMedia(block);
      return media ? { _type: 'richTextImage' as const, _key: block._key, media } : undefined;
    }),
  );
}

/**
 * Gallery row items. Items without media are skipped; images without alt
 * text are described from `title` ("<title>, gallery image n").
 */
export function toGallery(items: SanityGallery | null | undefined, title: string): GalleryItem[] {
  let imageNumber = 0;
  return compact(
    items?.map((item): GalleryItem | undefined => {
      if (item._type === 'galleryVideo') {
        const embedUrl = item.url ? toEmbedUrl(item.url) : undefined;
        const file = item.file?.url
          ? { url: item.file.url, mimeType: item.file.mimeType ?? undefined }
          : undefined;
        if (!embedUrl && !file) return undefined;
        return {
          kind: 'video',
          id: item._key,
          caption: item.caption ?? undefined,
          embedUrl,
          file,
          poster: toMedia(item.poster),
        };
      }
      const media = toMedia(item);
      if (!media) return undefined;
      imageNumber += 1;
      return {
        kind: 'image',
        id: item._key,
        caption: item.caption ?? undefined,
        media: { ...media, alt: media.alt || `${title}, gallery image ${imageNumber}` },
      };
    }),
  );
}

/** A downloadable file (PDF): CDN URL that downloads with its filename, plus a size label. */
export function toDownload(
  asset: { url: string; originalFilename: string | null; size: number | null } | null | undefined,
  fallbackName: string,
): FileDownload | undefined {
  if (!asset?.url) return undefined;
  const filename = asset.originalFilename ?? fallbackName;
  return {
    // `?dl=` makes the Sanity CDN send it as a download with this filename.
    url: `${asset.url}?dl=${encodeURIComponent(filename)}`,
    filename,
    sizeLabel: asset.size ? formatFileSize(asset.size) : undefined,
  };
}

/** "1.2 MB", "340 KB". */
function formatFileSize(bytes: number): string {
  return bytes >= 1_000_000
    ? `${(bytes / 1_000_000).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1000))} KB`;
}

/** Drops `undefined` entries left by mappers that skip incomplete documents. */
export function compact<T>(items: (T | undefined)[] | null | undefined): T[] {
  return (items ?? []).filter((item): item is T => item !== undefined);
}
