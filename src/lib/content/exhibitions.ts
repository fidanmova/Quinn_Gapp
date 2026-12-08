import 'server-only';

import { placeholderExhibitions } from '@/content/placeholder';
import { isSanityConfigured } from '@/sanity/env';
import { cachedSanity } from '@/sanity/lib/live';
import { EXHIBITION_QUERY, EXHIBITION_SLUGS_QUERY } from '@/sanity/queries';
import type { ExhibitionDetail, GalleryItem } from '@/types/content';
import { exhibitionStatus } from '@/utils/exhibition';
import { toEmbedUrl } from '@/utils/video';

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
    let imageNumber = 0;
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
        posterPdf: data.posterPdf?.url
          ? {
              // `?dl=` makes the Sanity CDN send it as a download with this filename.
              url: `${data.posterPdf.url}?dl=${encodeURIComponent(data.posterPdf.originalFilename ?? `${data.slug}-poster.pdf`)}`,
              filename: data.posterPdf.originalFilename ?? `${data.slug}-poster.pdf`,
              sizeLabel: data.posterPdf.size ? formatFileSize(data.posterPdf.size) : undefined,
            }
          : undefined,
        gallery: compact(
          data.gallery?.map((item): GalleryItem | undefined => {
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
              // Alt text is optional on gallery images; describe them from the exhibition.
              media: { ...media, alt: media.alt || `${data.title}, gallery image ${imageNumber}` },
            };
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

/** "1.2 MB", "340 KB". */
function formatFileSize(bytes: number): string {
  return bytes >= 1_000_000
    ? `${(bytes / 1_000_000).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1000))} KB`;
}
