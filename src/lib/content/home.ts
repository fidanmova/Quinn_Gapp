import 'server-only';

import { EXHIBITIONS_PAGE_HREF, HOME_EXHIBITION_COUNT } from '@/config/sections';

import {
  placeholderExhibitions,
  placeholderExhibitionsSection,
  placeholderHomePage,
} from '@/content/placeholder';
import { isSanityConfigured } from '@/sanity/env';
import { cachedSanity } from '@/sanity/lib/live';
import { HOME_PAGE_QUERY } from '@/sanity/queries';
import type { HOME_PAGE_QUERY_RESULT } from '@/sanity/types';
import type { DigitalProduct, Exhibition, HomePage, Insight, Publication } from '@/types/content';
import { exhibitionStatus } from '@/utils/exhibition';

import { placeholderDigitalProductCards } from './digitalProducts';
import { compact, toDigitalProduct, toExhibition, toLink, toMedia } from './map';
import { getToday } from './today';

type SanityHomePage = NonNullable<HOME_PAGE_QUERY_RESULT>;

/**
 * Homepage content: Sanity first, placeholder content for anything Sanity
 * doesn't have yet. Each section (and each hero field) falls back on its own,
 * so the page is always complete while it is being filled in the Studio.
 * Once everything is in Sanity, delete `withPlaceholderFallback` and
 * `src/content/placeholder`.
 */
export async function getHomePage(): Promise<HomePage> {
  const today = await getToday();
  if (!isSanityConfigured) return withPlaceholderFallback({}, today);

  const { data } = await cachedSanity({
    query: HOME_PAGE_QUERY,
    perspective: 'published',
    stega: false,
  });
  return withPlaceholderFallback(data ? fromSanity(data, today) : {}, today);
}

/** Sanity sections that are present and complete enough to render. */
type CmsHomePage = Partial<
  Omit<HomePage, 'hero' | 'exhibitions' | 'statement' | 'services' | 'insights' | 'publications'>
> & {
  hero?: Partial<HomePage['hero']>;
  /** Each part falls back on its own (Bio page text, Selected work button). */
  statement?: Partial<NonNullable<HomePage['statement']>>;
  /** Heading/intro (Exhibition page) and entries fall back independently. */
  exhibitionsHeader?: { heading?: string; intro?: string };
  exhibitionEntries?: Exhibition[];
  /** How many exhibitions exist in Sanity (the home page shows the first few). */
  exhibitionTotal?: number;
  /** Section text (home page) and its entries (digital products) fall back independently. */
  services?: Omit<NonNullable<HomePage['services']>, 'items'>;
  digitalProducts?: DigitalProduct[];
  /** Films section text (home page) and its entries (film documents) fall back independently. */
  insights?: Omit<NonNullable<HomePage['insights']>, 'items'>;
  films?: Insight[];
  /** Publications section: each text (Publications page) and the names fall back on their own. */
  publicationsHeader?: { eyebrow?: string; heading?: string; intro?: string };
  publicationEntries?: Publication[];
};

function withPlaceholderFallback(cms: CmsHomePage, today: string): HomePage {
  const fallback = placeholderHomePage;
  const fromCms = Boolean(cms.exhibitionEntries?.length);
  const [lead, ...items] = fromCms
    ? (cms.exhibitionEntries ?? [])
    : placeholderExhibitions.map((exhibition) => ({
        ...exhibition,
        status: exhibitionStatus(exhibition.startDate, exhibition.endDate, today),
      }));
  const exhibitionTotal = fromCms ? (cms.exhibitionTotal ?? 0) : placeholderExhibitions.length;

  const services = cms.services ?? fallback.services;
  // Films section: heading/button from the home page, entries from film documents.
  const filmsSection = cms.insights
    ? { ...cms.insights, items: fallback.insights?.items ?? [] }
    : fallback.insights;

  return {
    hero: {
      headline: cms.hero?.headline || fallback.hero.headline,
      eyebrow: cms.hero?.eyebrow ?? fallback.hero.eyebrow,
      intro: cms.hero?.intro ?? fallback.hero.intro,
      image: cms.hero?.image ?? fallback.hero.image,
    },
    statement: fallback.statement && {
      heading: cms.statement?.heading || fallback.statement.heading,
      text: cms.statement?.text || fallback.statement.text,
      cta: cms.statement?.cta ?? fallback.statement.cta,
    },
    exhibitions: lead && {
      eyebrow: placeholderExhibitionsSection.eyebrow,
      heading: cms.exhibitionsHeader?.heading || placeholderExhibitionsSection.heading,
      intro: cms.exhibitionsHeader?.intro || placeholderExhibitionsSection.intro,
      lead,
      items: items.slice(0, HOME_EXHIBITION_COUNT - 1),
      allHref: exhibitionTotal > HOME_EXHIBITION_COUNT ? EXHIBITIONS_PAGE_HREF : undefined,
    },
    services: services && {
      ...services,
      items: cms.digitalProducts?.length ? cms.digitalProducts : placeholderDigitalProductCards,
    },
    publications: fallback.publications && {
      eyebrow: cms.publicationsHeader?.eyebrow || fallback.publications.eyebrow,
      heading: cms.publicationsHeader?.heading || fallback.publications.heading,
      intro: cms.publicationsHeader?.intro || fallback.publications.intro,
      items: cms.publicationEntries?.length ? cms.publicationEntries : fallback.publications.items,
    },
    // Photography comes only from Sanity (no placeholder): the section is hidden until projects are added.
    photography: cms.photography,
    insights: filmsSection && {
      ...filmsSection,
      items: cms.films?.length ? cms.films : filmsSection.items,
    },
  };
}

function fromSanity(data: SanityHomePage, today: string): CmsHomePage {
  const heroImage = toMedia(data.hero?.image);
  const { hero, services, insights } = data;

  const servicesImage = toMedia(services?.image);
  const latestFilms = compact(
    data.latestFilms.map((film) => {
      const image = toMedia(film.image);
      return image
        ? {
            id: film._id,
            title: film.title,
            category: film.category,
            excerpt: film.excerpt ?? undefined,
            publishedAt: film.releaseDate ?? undefined,
            // No film pages yet: open the video, else the Films section.
            href: film.videoUrl ?? '/films',
            image,
          }
        : undefined;
    }),
  );

  return {
    hero: {
      headline: hero?.headline || undefined,
      eyebrow: hero?.eyebrow ?? undefined,
      intro: hero?.intro ?? undefined,
      image: heroImage,
    },
    statement: {
      heading: data.bio?.title || undefined,
      text: data.bio?.intro || undefined,
      cta: toLink(data.selectedWork?.cta),
    },
    exhibitionsHeader: data.exhibitionSection
      ? {
          heading: data.exhibitionSection.title ?? undefined,
          intro: data.exhibitionSection.intro ?? undefined,
        }
      : undefined,
    digitalProducts: data.digitalProducts.map(toDigitalProduct),
    exhibitionTotal: data.exhibitionTotal,
    exhibitionEntries: compact(
      data.exhibitions.map((exhibition) => toExhibition(exhibition, today)),
    ),
    services:
      services && servicesImage
        ? {
            eyebrow: services.eyebrow ?? undefined,
            heading: services.heading,
            intro: services.intro ?? undefined,
            image: servicesImage,
            cta: toLink(services.cta),
          }
        : undefined,
    publicationsHeader: data.publicationSection
      ? {
          eyebrow: data.publicationSection.title || undefined,
          heading: data.publicationSection.homeHeading || undefined,
          intro: data.publicationSection.intro || undefined,
        }
      : undefined,
    publicationEntries: data.publications.map((publication) => ({
      id: publication._id,
      name: publication.name,
      href: `/publications/${publication.slug}`,
    })),
    photography: compact(
      data.photography?.map((photo) => {
        const image = toMedia(photo.image);
        return image
          ? {
              id: photo._id,
              title: photo.name,
              quote: photo.quote?.trim() || undefined,
              slug: photo.slug,
              href: `/photography/${photo.slug}`,
              // Alt text falls back to the title.
              image: { ...image, alt: image.alt || photo.name },
              caption: photo.caption ?? undefined,
            }
          : undefined;
      }),
    ),
    insights: insights
      ? {
          eyebrow: insights.eyebrow ?? undefined,
          heading: insights.heading,
          cta: toLink(insights.cta),
        }
      : undefined,
    films: latestFilms,
  };
}
