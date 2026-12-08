import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ImageReveal } from '@/components/animations/ImageReveal';
import { Reveal } from '@/components/animations/Reveal';
import { TextReveal } from '@/components/animations/TextReveal';
import { EXHIBITIONS_ANCHOR } from '@/components/sections/Exhibitions';
import { Cta } from '@/components/ui/Cta';
import { MediaImage } from '@/components/ui/MediaImage';
import { RichText } from '@/components/ui/RichText';
import { Section } from '@/components/ui/Section';
import { getExhibition, getExhibitionSlugs } from '@/lib/content/exhibitions';
import { formatDateRange, statusLabels } from '@/utils/exhibition';

/**
 * Exhibition page (`/exhibition/<slug>`). Published exhibitions are
 * prerendered; ones published later render on first visit and are then cached
 * (Sanity Live revalidates them on change).
 */
export async function generateStaticParams() {
  const slugs = await getExhibitionSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/exhibition/[slug]'>): Promise<Metadata> {
  const exhibition = await getExhibition((await params).slug);
  if (!exhibition) return {};
  return {
    title: exhibition.title,
    description: exhibition.excerpt,
    openGraph: { title: exhibition.title, description: exhibition.excerpt },
  };
}

export default async function ExhibitionPage({ params }: PageProps<'/exhibition/[slug]'>) {
  const exhibition = await getExhibition((await params).slug);
  if (!exhibition) notFound();

  const place = [exhibition.venue, exhibition.city].filter(Boolean).join(', ');

  return (
    <article>
      <Section tone="dark" className="pt-32 pb-16 md:pt-44 md:pb-24">
        <div className="container-page">
          <p className="text-label">
            {statusLabels[exhibition.status]}
            {place && <span className="text-muted"> · {place}</span>}
          </p>
          <TextReveal
            as="h1"
            text={exhibition.title}
            trigger="mount"
            delay={0.1}
            className="mt-6 max-w-5xl font-serif text-headline-lg font-semibold text-balance"
          />
          <p className="mt-6 text-lead text-muted">
            <time dateTime={exhibition.startDate}>
              {formatDateRange(exhibition.startDate, exhibition.endDate)}
            </time>
          </p>
        </div>
      </Section>

      <Section tone="dark" className="pb-20 md:pb-28">
        <div className="container-page">
          <ImageReveal
            trigger="mount"
            delay={0.2}
            className="-mx-5 aspect-[4/3] md:-mx-10 md:aspect-[16/9] lg:mx-0"
          >
            <MediaImage
              media={exhibition.image}
              priority
              sizes="(min-width: 1200px) 1280px, 100vw"
            />
          </ImageReveal>
        </div>
      </Section>

      <Section tone="light" className="section-y">
        <div className="container-page grid-editorial gap-y-10">
          {exhibition.excerpt && (
            <Reveal className="col-span-12 lg:col-span-4">
              <p className="font-serif text-title-sm whitespace-pre-line">{exhibition.excerpt}</p>
            </Reveal>
          )}
          {exhibition.body.length > 0 && (
            <Reveal className="col-span-12 max-w-2xl lg:col-span-7 lg:col-start-6">
              <RichText value={exhibition.body} />
            </Reveal>
          )}
        </div>

        {exhibition.gallery.length > 0 && (
          <div className="container-page mt-20 grid gap-5 sm:grid-cols-2 md:mt-28 md:gap-8">
            {exhibition.gallery.map((image, index) => (
              <Reveal key={image.id} delay={(index % 2) * 0.1}>
                <ImageReveal className="aspect-[4/3]">
                  <MediaImage media={image} sizes="(min-width: 600px) 50vw, 100vw" />
                </ImageReveal>
              </Reveal>
            ))}
          </div>
        )}

        <div className="container-page mt-20 md:mt-28">
          <div className="border-t border-divider pt-10">
            <Cta href={`/#${EXHIBITIONS_ANCHOR}`} variant="text">
              All exhibitions
            </Cta>
          </div>
        </div>
      </Section>
    </article>
  );
}
