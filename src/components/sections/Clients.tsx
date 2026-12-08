import Image from 'next/image';

import { Reveal } from '@/components/animations/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { HomePage } from '@/types/content';

type ClientsProps = { clients: NonNullable<HomePage['clients']> };

/**
 * Client roster. Logos are shown in a single muted tone that lifts on hover;
 * clients without a logo are set as wordmarks so the grid stays even.
 * Rendered inside the dark section shared with testimonials.
 */
export function Clients({ clients }: ClientsProps) {
  return (
    <div className="container-page">
      <Reveal className="mx-auto max-w-3xl text-center">
        {clients.eyebrow && <Eyebrow>{clients.eyebrow}</Eyebrow>}
        <h2 className="font-serif text-headline font-semibold text-balance">{clients.heading}</h2>
        {clients.intro && <p className="mt-6 text-lead text-muted">{clients.intro}</p>}
      </Reveal>

      <Reveal
        as="ul"
        staggerChildren={0.04}
        className="mt-16 grid grid-cols-2 gap-x-6 sm:grid-cols-3 md:mt-20 lg:grid-cols-6"
      >
        {clients.items.map((client) => (
          <Reveal
            as="li"
            key={client.id}
            variant="fade"
            className="flex h-24 items-center justify-center text-muted transition-colors duration-300 hover:text-foreground md:h-32"
          >
            {client.logo ? (
              <span className="relative block h-10 w-36 opacity-70 transition-opacity duration-300 hover:opacity-100">
                <Image
                  src={client.logo.src}
                  alt={client.logo.alt || client.name}
                  fill
                  sizes="144px"
                  unoptimized={
                    typeof client.logo.src === 'string' && client.logo.src.endsWith('.svg')
                  }
                  className="object-contain"
                />
              </span>
            ) : (
              <span
                className="font-display text-xl leading-none font-semibold tracking-[0.06em] whitespace-nowrap uppercase md:text-2xl"
                style={{ fontVariationSettings: "'wdth' 62" }}
              >
                {client.name}
              </span>
            )}
          </Reveal>
        ))}
      </Reveal>
    </div>
  );
}
