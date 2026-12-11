import type { Metadata } from 'next';

import { Reveal } from '@/components/animations/Reveal';
import { TextReveal } from '@/components/animations/TextReveal';
import { EXHIBITIONS_ANCHOR, ExhibitionLabel } from '@/components/sections/Exhibitions';
import { Cta } from '@/components/ui/Cta';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { Section } from '@/components/ui/Section';
import { getExhibitionsPage } from '@/lib/content/exhibitions';
import { formatDateRange } from '@/utils/exhibition';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getExhibitionsPage();
  return {
    title: page.heading,
    description: page.intro,
    openGraph: { title: page.heading, description: page.intro },
  };
}

/**
 * All exhibitions and collaborations (`/exhibition`), newest first. The home
 * page shows only the first few and links here ("See all exhibitions").
 */
export default async function ExhibitionsPage() {
  const page = await getExhibitionsPage();

  return (
    <>
      <Section tone="dark" className="pt-32 pb-16 md:pt-44 md:pb-24">
        <div className="container-page">
          <TextReveal
            as="h1"
            text={page.heading}
            trigger="mount"
            className="max-w-5xl font-serif text-headline-lg font-semibold text-balance text-accent"
          />
          {page.intro && (
            <p className="mt-6 max-w-2xl animate-reveal-fade text-lead whitespace-pre-line text-muted [--reveal-delay:0.3s]">
              {page.intro}
            </p>
          )}
        </div>
      </Section>

      <Section tone="dark" className="pb-16 md:pb-24">
        <div className="container-page">
          <ol className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
            {page.exhibitions.map((exhibition, index) => (
              <Reveal as="li" key={exhibition.id} delay={(index % 3) * 0.08}>
                <EditorialCard
                  href={exhibition.href}
                  image={exhibition.image}
                  title={exhibition.title}
                  eyebrow={<ExhibitionLabel exhibition={exhibition} />}
                  meta={formatDateRange(exhibition.startDate, exhibition.endDate)}
                  summary={exhibition.excerpt}
                  ctaLabel="View exhibition"
                  imageFit="contain"
                  sizes="(min-width: 1200px) 30vw, (min-width: 600px) 45vw, 100vw"
                />
              </Reveal>
            ))}
          </ol>

          <div className="mt-16 border-t border-divider pt-10 md:mt-24">
            <Cta href={`/#${EXHIBITIONS_ANCHOR}`} variant="text">
              Back to home
            </Cta>
          </div>
        </div>
      </Section>
    </>
  );
}
