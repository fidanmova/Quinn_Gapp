import 'server-only';

import {
  placeholderExhibitions,
  placeholderExhibitionsSection,
  placeholderHomePage,
} from '@/content/placeholder';
import { isSanityConfigured } from '@/sanity/env';
import { cachedSanity } from '@/sanity/lib/live';
import { HOME_PAGE_QUERY } from '@/sanity/queries';
import type { HOME_PAGE_QUERY_RESULT } from '@/sanity/types';
import type { DigitalProduct, Exhibition, HomePage, Insight } from '@/types/content';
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
  Omit<HomePage, 'hero' | 'exhibitions' | 'statement' | 'services' | 'insights'>
> & {
  hero?: Partial<HomePage['hero']>;
  /** Each part falls back on its own (Bio page text, Selected work button). */
  statement?: Partial<NonNullable<HomePage['statement']>>;
  /** Heading/intro (Exhibition page) and entries fall back independently. */
  exhibitionsHeader?: { heading?: string; intro?: string };
  exhibitionEntries?: Exhibition[];
  /** Section text (home page) and its entries (digital products) fall back independently. */
  services?: Omit<NonNullable<HomePage['services']>, 'items'>;
  digitalProducts?: DigitalProduct[];
  /** Films section text (home page) and its entries (film documents) fall back independently. */
  insights?: Omit<NonNullable<HomePage['insights']>, 'items'>;
  films?: Insight[];
};

function withPlaceholderFallback(cms: CmsHomePage, today: string): HomePage {
  const fallback = placeholderHomePage;
  const [lead, ...items] = cms.exhibitionEntries?.length
    ? cms.exhibitionEntries
    : placeholderExhibitions.map((exhibition) => ({
        ...exhibition,
        status: exhibitionStatus(exhibition.startDate, exhibition.endDate, today),
      }));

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
      items: items.slice(0, 4),
    },
    services: services && {
      ...services,
      items: cms.digitalProducts?.length ? cms.digitalProducts : placeholderDigitalProductCards,
    },
    clients: cms.clients ?? fallback.clients,
    // Photography comes only from Sanity (no placeholder): the section is hidden until projects are added.
    photography: cms.photography,
    insights: filmsSection && {
      ...filmsSection,
      items: cms.films?.length ? cms.films : filmsSection.items,
    },
    closing: cms.closing?.length ? cms.closing : fallback.closing,
  };
}

function fromSanity(data: SanityHomePage, today: string): CmsHomePage {
  const heroImage = toMedia(data.hero?.image);
  const { hero, services, clients, insights } = data;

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
    clients:
      clients && clients.items?.length
        ? {
            eyebrow: clients.eyebrow ?? undefined,
            heading: clients.heading,
            intro: clients.intro ?? undefined,
            items: clients.items.map((client) => ({
              id: client._id,
              name: client.name,
              logo: toMedia(client.logo),
            })),
          }
        : undefined,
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
    closing: compact(
      data.closing?.map((panel) => {
        const cta = toLink(panel.cta);
        return cta ? { heading: panel.heading, text: panel.text ?? undefined, cta } : undefined;
      }),
    ),
  };
}
