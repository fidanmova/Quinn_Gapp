import Link from 'next/link';

import { Reveal } from '@/components/animations/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { PUBLICATIONS_ANCHOR } from '@/config/sections';
import type { HomePage, Publication } from '@/types/content';

type PublicationsProps = { publications: NonNullable<HomePage['publications']> };

/**
 * Publications roster: names set as wordmarks in a single muted tone that
 * lifts on hover.
 * Each opens its publication page. Rendered inside the dark section
 * shared with photography; the "Publications" menu item scrolls here.
 */
export function Publications({ publications }: PublicationsProps) {
  return (
    <div
      id={PUBLICATIONS_ANCHOR}
      // Keep the heading clear of the fixed header when jumped to from the menu.
      className="container-page scroll-mt-24 md:scroll-mt-32"
    >
      <Reveal className="mx-auto max-w-3xl text-center">
        {publications.eyebrow && <Eyebrow>{publications.eyebrow}</Eyebrow>}
        <h2 className="font-serif text-headline font-semibold text-balance">
          {publications.heading}
        </h2>
        {publications.intro && <p className="mt-6 text-lead text-muted">{publications.intro}</p>}
      </Reveal>

      <Reveal
        as="ul"
        staggerChildren={0.04}
        className="mt-16 grid grid-cols-2 gap-x-6 sm:grid-cols-3 md:mt-20 lg:grid-cols-6"
      >
        {publications.items.map((publication) => (
          <Reveal as="li" key={publication.id} variant="fade">
            {publication.href ? (
              <Link href={publication.href} className={itemClasses}>
                <Mark publication={publication} />
              </Link>
            ) : (
              <div className={itemClasses}>
                <Mark publication={publication} />
              </div>
            )}
          </Reveal>
        ))}
      </Reveal>
    </div>
  );
}

const itemClasses =
  'group/pub flex h-24 items-center justify-center text-muted transition-colors duration-300 hover:text-foreground md:h-32';

/** The name, set as a wordmark. */
function Mark({ publication }: { publication: Publication }) {
  return (
    <span
      className="text-center font-display text-xl leading-none font-semibold tracking-[0.06em] text-balance uppercase md:text-2xl"
      style={{ fontVariationSettings: "'wdth' 62" }}
    >
      {publication.name}
    </span>
  );
}
