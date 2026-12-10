import 'server-only';

import { SITE_SECTIONS } from '@/config/sections';
import { placeholderDigitalProducts } from '@/content/placeholder';
import { isSanityConfigured } from '@/sanity/env';
import { cachedSanity } from '@/sanity/lib/live';
import {
  DIGITAL_PRODUCT_QUERY,
  DIGITAL_PRODUCT_SLUGS_QUERY,
  DIGITAL_PRODUCTS_PAGE_QUERY,
} from '@/sanity/queries';
import type { DigitalProduct, DigitalProductDetail } from '@/types/content';
import { toFigmaEmbedUrl } from '@/utils/figma';

import { compact, toDigitalProduct, toMedia, toRichText } from './map';

export type DigitalProductsPage = {
  heading: string;
  intro?: string;
  description?: string;
  products: DigitalProduct[];
};

const sectionTitle =
  SITE_SECTIONS.find((section) => section.key === 'digital-design')?.title ?? 'Digital Design';

/**
 * Digital products. Sanity first; the projects in `placeholderDigitalProducts`
 * are shown (and get pages) until real ones are published (`npm run seed`
 * creates them in Sanity).
 */
const placeholderProducts: DigitalProductDetail[] = placeholderDigitalProducts.map((product) => ({
  ...product,
  id: `placeholder-${product.slug}`,
  href: `/digital-design/${product.slug}`,
  embedUrl: toFigmaEmbedUrl(product.figmaUrl),
  body: [],
  caseStudy: [],
}));

/** Card data only — `placeholderProducts` also carry their detail fields. */
const toCard = ({ id, title, slug, href, tagline, excerpt }: DigitalProduct): DigitalProduct => ({
  id,
  title,
  slug,
  href,
  tagline,
  excerpt,
});

/** Used by the home page when Sanity has no digital products yet. */
export const placeholderDigitalProductCards = placeholderProducts.slice(0, 4).map(toCard);

/** /digital-design: heading from the Digital Design section page, then every product. */
export async function getDigitalProductsPage(): Promise<DigitalProductsPage> {
  const data = isSanityConfigured
    ? (
        await cachedSanity({
          query: DIGITAL_PRODUCTS_PAGE_QUERY,
          perspective: 'published',
          stega: false,
        })
      ).data
    : undefined;
  const products = data?.products.map(toDigitalProduct) ?? [];

  return {
    heading: data?.page?.title || sectionTitle,
    intro: data?.page?.intro ?? undefined,
    description: data?.page?.seoDescription || data?.page?.intro || undefined,
    products: products.length ? products : placeholderProducts.map(toCard),
  };
}

/** One product page, with the Figma prototype's embed URL. */
export async function getDigitalProduct(slug: string): Promise<DigitalProductDetail | undefined> {
  if (isSanityConfigured) {
    const { data } = await cachedSanity({
      query: DIGITAL_PRODUCT_QUERY,
      params: { slug },
      perspective: 'published',
      stega: false,
    });
    if (data) {
      return {
        ...toDigitalProduct(data),
        figmaUrl: data.figmaUrl,
        embedUrl: toFigmaEmbedUrl(data.figmaUrl),
        body: toRichText(data.body),
        caseStudy: compact(
          data.caseStudy?.map((image, index) => {
            const media = toMedia(image);
            return (
              media && { ...media, alt: media.alt || `${data.title}, case study page ${index + 1}` }
            );
          }),
        ),
      };
    }
  }
  return placeholderProducts.find((product) => product.slug === slug);
}

/** Slugs to prerender: every published product, plus placeholders while they're shown. */
export async function getDigitalProductSlugs(): Promise<string[]> {
  const fromSanity = isSanityConfigured
    ? ((
        await cachedSanity({
          query: DIGITAL_PRODUCT_SLUGS_QUERY,
          perspective: 'published',
          stega: false,
        })
      ).data ?? [])
    : [];
  return [...new Set([...fromSanity, ...placeholderProducts.map((product) => product.slug)])];
}
