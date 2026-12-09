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
import type { DigitalProduct, Exhibition, HomePage } from '@/types/content';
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
type CmsHomePage = Partial<Omit<HomePage, 'hero' | 'exhibitions' | 'statement' | 'services'>> & {
  hero?: Partial<HomePage['hero']>;
  /** Each part falls back on its own (Bio page text, Selected work button). */
  statement?: Partial<NonNullable<HomePage['statement']>>;
  /** Heading/intro (Exhibition page) and entries fall back independently. */
  exhibitionsHeader?: { heading?: string; intro?: string };
  exhibitionEntries?: Exhibition[];
  /** Section text (home page) and its entries (digital products) fall back independently. */
  services?: Omit<NonNullable<HomePage['services']>, 'items'>;
  digitalProducts?: DigitalProduct[];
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
    testimonials: cms.testimonials?.length ? cms.testimonials : fallback.testimonials,
    statistics: cms.statistics ?? fallback.statistics,
    insights: cms.insights ?? fallback.insights,
    closing: cms.closing?.length ? cms.closing : fallback.closing,
  };
}

function fromSanity(data: SanityHomePage, today: string): CmsHomePage {
  const heroImage = toMedia(data.hero?.image);
  const { hero, services, clients, statistics, insights } = data;

  const servicesImage = toMedia(services?.image);
  const latestInsights = compact(
    data.latestInsights.map((insight) => {
      const image = toMedia(insight.image);
      return image
        ? {
            id: insight._id,
            title: insight.title,
            category: insight.category,
            excerpt: insight.excerpt,
            publishedAt: insight.publishedAt,
            href: `/insights/${insight.slug}`,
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
    testimonials: (data.testimonials ?? []).map((testimonial) => ({
      id: testimonial._id,
      quote: testimonial.quote,
      author: testimonial.author,
      role: testimonial.role,
      image: toMedia(testimonial.image),
    })),
    statistics:
      statistics && statistics.items?.length
        ? {
            eyebrow: statistics.eyebrow ?? undefined,
            heading: statistics.heading,
            items: statistics.items.map((item) => ({
              value: item.value,
              suffix: item.suffix ?? undefined,
              label: item.label,
            })),
          }
        : undefined,
    insights:
      insights && latestInsights.length
        ? {
            eyebrow: insights.eyebrow ?? undefined,
            heading: insights.heading,
            items: latestInsights,
            cta: toLink(insights.cta),
          }
        : undefined,
    closing: compact(
      data.closing?.map((panel) => {
        const cta = toLink(panel.cta);
        return cta ? { heading: panel.heading, text: panel.text ?? undefined, cta } : undefined;
      }),
    ),
  };
}
