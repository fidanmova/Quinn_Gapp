import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Reveal } from '@/components/animations/Reveal';
import { TextReveal } from '@/components/animations/TextReveal';
import { ExhibitionLabel } from '@/components/sections/Exhibitions';
import { Cta } from '@/components/ui/Cta';
import { GalleryCarousel } from '@/components/ui/GalleryCarousel';
import { LinkEmbed } from '@/components/ui/LinkEmbed';
import { RichText } from '@/components/ui/RichText';
import { Section } from '@/components/ui/Section';
import { EXHIBITIONS_PAGE_HREF } from '@/config/sections';
import { getExhibition, getExhibitionSlugs } from '@/lib/content/exhibitions';
import { formatDateRange } from '@/utils/exhibition';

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

  return (
    <article>
      <Section tone="dark" className="pt-32 pb-16 md:pt-44 md:pb-24">
        <div className="container-page">
          <p className="text-label">
            <ExhibitionLabel exhibition={exhibition} />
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
          {exhibition.posterPdf && (
            <Cta href={exhibition.posterPdf.url} className="mt-8">
              Download poster (PDF
              {exhibition.posterPdf.sizeLabel && `, ${exhibition.posterPdf.sizeLabel}`})
            </Cta>
          )}
        </div>
      </Section>

      {/* Lime band with black text, as on the home page. */}
      {(exhibition.excerpt || exhibition.body.length > 0) && (
        <Section tone="accent" className="section-y">
          <div className="container-page grid-editorial gap-y-10">
            {exhibition.excerpt && (
              <Reveal className="col-span-12 lg:col-span-5">
                <p className="font-serif text-title font-semibold whitespace-pre-line">
                  {exhibition.excerpt}
                </p>
              </Reveal>
            )}
            {exhibition.body.length > 0 && (
              <Reveal className="col-span-12 max-w-2xl lg:col-span-6 lg:col-start-7">
                <RichText value={exhibition.body} />
              </Reveal>
            )}
          </div>
        </Section>
      )}

      {/* Related links, shown on the page (or as cards where a site doesn't allow it). */}
      {exhibition.links && exhibition.links.length > 0 && (
        <Section tone="dark" aria-labelledby="exhibition-links" className="pt-16 md:pt-24">
          <div className="container-page">
            <h2 id="exhibition-links" className="mb-6 text-label md:mb-8">
              Links
            </h2>
            <div className="flex flex-col gap-12 md:gap-16">
              {exhibition.links.map((link, index) => (
                <Reveal key={`${index}-${link.url}`}>
                  <LinkEmbed link={link} title={`${exhibition.title}, link ${index + 1}`} />
                </Reveal>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* Gallery: images and videos in a row, browsed with arrows; under the lime text band. */}
      <Section
        tone="dark"
        className={exhibition.gallery.length > 0 ? 'section-y' : 'py-14 md:py-20'}
      >
        {exhibition.gallery.length > 0 && (
          <Reveal className="container-page">
            <GalleryCarousel items={exhibition.gallery} label="Gallery" />
          </Reveal>
        )}

        <div
          className={
            exhibition.gallery.length > 0 ? 'container-page mt-16 md:mt-24' : 'container-page'
          }
        >
          <div className="border-t border-divider pt-10">
            <Cta href={EXHIBITIONS_PAGE_HREF} variant="text">
              All exhibitions
            </Cta>
          </div>
        </div>
      </Section>
    </article>
  );
}
