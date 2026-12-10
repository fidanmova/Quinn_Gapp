import 'server-only';

import { isSanityConfigured } from '@/sanity/env';
import { cachedSanity } from '@/sanity/lib/live';
import { PUBLICATION_QUERY, PUBLICATION_SLUGS_QUERY } from '@/sanity/queries';
import type { PublicationDetail } from '@/types/content';

import { toEmbeddedLink } from './embed';
import { toMedia } from './map';

/** Publication pages, from Sanity only. */
export async function getPublication(slug: string): Promise<PublicationDetail | undefined> {
  if (!isSanityConfigured) return undefined;
  const { data } = await cachedSanity({
    query: PUBLICATION_QUERY,
    params: { slug },
    perspective: 'published',
    stega: false,
  });
  if (!data) return undefined;

  // Links saved in the earlier label + URL format are skipped until re-entered as plain links.
  const urls = (data.links ?? []).filter((link) => typeof link === 'string');
  const [firstLink, ...otherLinks] = urls;
  const image = toMedia(data.previewImage);
  const previewImage = image && { ...image, alt: image.alt || `${data.name}, article preview` };

  return {
    id: data._id,
    label: data.label?.trim() || undefined,
    subtitle: data.subtitle?.trim() || undefined,
    name: data.name,
    slug: data.slug,
    preview: previewImage && {
      image: previewImage,
      href: firstLink,
      host: firstLink ? hostOf(firstLink) : undefined,
    },
    links: await Promise.all((previewImage ? otherLinks : urls).map(toEmbeddedLink)),
    articles: (data.articles ?? []).map((article) => ({
      id: article._key,
      source: article.source?.trim() || undefined,
      title: article.title,
      href: article.url ?? undefined,
    })),
  };
}

/** Slugs to prerender: every published publication. */
export async function getPublicationSlugs(): Promise<string[]> {
  if (!isSanityConfigured) return [];
  const { data } = await cachedSanity({
    query: PUBLICATION_SLUGS_QUERY,
    perspective: 'published',
    stega: false,
  });
  return data ?? [];
}

/** "stern.de" from a URL. */
function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}
