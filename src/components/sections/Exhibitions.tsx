import Link from 'next/link';

import { ImageReveal } from '@/components/animations/ImageReveal';
import { Reveal } from '@/components/animations/Reveal';
import { Cta } from '@/components/ui/Cta';
import { EditorialCard } from '@/components/ui/EditorialCard';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MediaImage } from '@/components/ui/MediaImage';
import { Section } from '@/components/ui/Section';
import type { Exhibition, HomePage } from '@/types/content';
import { cn } from '@/utils/cn';
import { formatDateRange, statusLabels } from '@/utils/exhibition';

type ExhibitionsProps = { exhibitions: NonNullable<HomePage['exhibitions']> };

const LARGE = '(min-width: 600px) 55vw, 100vw';
const SMALL = '(min-width: 600px) 38vw, 100vw';

/** Anchor the main menu's "Exhibition" item scrolls to (`/#exhibition`). */
export const EXHIBITIONS_ANCHOR = 'exhibition';

const place = (exhibition: Exhibition) =>
  [exhibition.venue, exhibition.city].filter(Boolean).join(', ');

/** "Exhibition · Venue, City" — the one label format for every exhibition (lead, cards, page). */
export function ExhibitionLabel({ exhibition }: { exhibition: Exhibition }) {
  const where = place(exhibition);
  return (
    <>
      {statusLabels[exhibition.status]}
      {where && <span className="text-muted"> · {where}</span>}
    </>
  );
}

/**
 * Exhibitions, filled automatically from Sanity: the lead (featured, else
 * newest) in a text panel cut into a right-bleeding image, then an asymmetric
 * 7/5 → 5/7 grid. Every image and title links to the exhibition's page.
 */
export function Exhibitions({ exhibitions }: ExhibitionsProps) {
  const { lead } = exhibitions;
  const rows = chunk(exhibitions.items, 2);

  return (
    <Section
      id={EXHIBITIONS_ANCHOR}
      tone="dark"
      // Keep the heading clear of the fixed header when jumped to from the menu.
      className="scroll-mt-16 overflow-hidden section-y md:scroll-mt-24"
    >
      <div className="container-page">
        <div className="grid-editorial items-start">
          <Reveal className="relative z-10 col-span-12 bg-background pb-10 md:col-span-9 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:pr-12 lg:pb-16">
            {exhibitions.eyebrow && <Eyebrow>{exhibitions.eyebrow}</Eyebrow>}
            <h2 className="font-serif text-headline font-semibold text-balance">
              {exhibitions.heading}
            </h2>
            {exhibitions.intro && (
              <p className="mt-5 max-w-lg whitespace-pre-line text-muted">{exhibitions.intro}</p>
            )}

            <div className="mt-10 border-t border-divider pt-8 md:mt-12">
              <p className="text-label">
                <ExhibitionLabel exhibition={lead} />
              </p>
              <h3 className="mt-3 font-serif text-title">
                <Link href={lead.href} className="transition-colors duration-500 hover:text-accent">
                  {lead.title}
                </Link>
              </h3>
              <p className="mt-2 text-muted">{formatDateRange(lead.startDate, lead.endDate)}</p>
              {lead.excerpt && <p className="mt-5 max-w-lg whitespace-pre-line">{lead.excerpt}</p>}
              <Cta href={lead.href} className="mt-8">
                View exhibition
              </Cta>
            </div>
          </Reveal>
          {/* Same destination as the title link; hidden from the tab order to avoid a duplicate stop. */}
          <Link
            href={lead.href}
            tabIndex={-1}
            aria-hidden="true"
            className="group/lead col-span-12 -mx-5 block md:-mx-10 lg:col-span-9 lg:col-start-4 lg:row-start-1 lg:mt-28 lg:mr-[-5rem] lg:ml-0"
          >
            <ImageReveal className="aspect-[4/3] bg-surface md:aspect-[16/10] lg:aspect-[4/3]">
              <MediaImage
                media={lead.image}
                fit="contain"
                ambient
                sizes="(min-width: 1200px) 75vw, 100vw"
                className="transition-transform duration-[1.2s] ease-out group-hover/lead:scale-[1.03]"
              />
            </ImageReveal>
          </Link>
        </div>

        {rows.length > 0 && (
          <div className="mt-24 md:mt-32 lg:mt-40">
            {rows.map((row, rowIndex) => (
              <div
                key={row.map((exhibition) => exhibition.id).join()}
                className={cn(
                  'grid gap-y-16 sm:grid-cols-12 sm:gap-y-0',
                  rowIndex > 0 &&
                    'mt-16 sm:mt-8 sm:border-t sm:border-divider sm:pt-8 md:mt-10 md:pt-10',
                )}
              >
                {row.map((exhibition, index) => {
                  // Alternate large/small so the grid reads as a zig-zag.
                  const isLarge = (index + rowIndex) % 2 === 0;
                  return (
                    <Reveal
                      key={exhibition.id}
                      delay={index * 0.1}
                      className={cn(
                        isLarge ? 'sm:col-span-7' : 'sm:col-span-5',
                        index === 0
                          ? 'sm:pr-5 md:pr-8'
                          : 'sm:border-l sm:border-divider sm:pl-5 md:pl-8',
                      )}
                    >
                      <EditorialCard
                        href={exhibition.href}
                        image={exhibition.image}
                        title={exhibition.title}
                        eyebrow={<ExhibitionLabel exhibition={exhibition} />}
                        meta={formatDateRange(exhibition.startDate, exhibition.endDate)}
                        summary={exhibition.excerpt}
                        ctaLabel="View exhibition"
                        imageFit="contain"
                        sizes={isLarge ? LARGE : SMALL}
                      />
                    </Reveal>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {exhibitions.allHref && (
          <Reveal className="mt-16 border-t border-divider pt-10 md:mt-24">
            <Cta href={exhibitions.allHref}>See all exhibitions</Cta>
          </Reveal>
        )}
      </div>
    </Section>
  );
}

function chunk<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) rows.push(items.slice(i, i + size));
  return rows;
}
