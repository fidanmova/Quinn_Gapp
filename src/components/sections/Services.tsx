import { ImageReveal } from '@/components/animations/ImageReveal';
import { Reveal } from '@/components/animations/Reveal';
import { Cta } from '@/components/ui/Cta';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { IndexCard } from '@/components/ui/IndexCard';
import { MediaImage } from '@/components/ui/MediaImage';
import { Section } from '@/components/ui/Section';
import type { HomePage } from '@/types/content';
import { cn } from '@/utils/cn';

type ServicesProps = { services: NonNullable<HomePage['services']> };

/** Digital Design: text panel overlapping a large image, then the digital products as a ruled index (each links to its page). */
export function Services({ services }: ServicesProps) {
  return (
    <Section tone="light" className="section-y">
      <div className="container-page">
        <div className="grid-editorial items-center">
          <ImageReveal className="col-span-12 aspect-[3/2] lg:col-span-9 lg:col-start-4 lg:row-start-1">
            <MediaImage media={services.image} sizes="(min-width: 1200px) 70vw, 100vw" />
          </ImageReveal>
          <Reveal className="relative z-10 col-span-12 bg-background pt-10 md:col-span-9 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:py-16 lg:pr-12">
            {services.eyebrow && <Eyebrow>{services.eyebrow}</Eyebrow>}
            <h2 className="font-serif text-headline font-semibold text-balance">
              {services.heading}
            </h2>
            {services.intro && (
              <p className="mt-6 max-w-lg whitespace-pre-line text-muted">{services.intro}</p>
            )}
            {services.cta && (
              <Cta href={services.cta.href} className="mt-8">
                {services.cta.label}
              </Cta>
            )}
          </Reveal>
        </div>

        {services.items.length > 0 && (
          <ol
            className={cn(
              'mt-20 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-28',
              services.items.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4',
            )}
          >
            {services.items.map((product, index) => (
              <Reveal as="li" key={product.id} delay={index * 0.08}>
                <IndexCard
                  href={product.href}
                  index={index + 1}
                  title={product.title}
                  meta={product.tagline}
                  summary={product.excerpt}
                  ctaLabel="View prototype"
                />
              </Reveal>
            ))}
          </ol>
        )}
      </div>
    </Section>
  );
}
