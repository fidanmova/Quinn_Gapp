import { ImageReveal } from '@/components/animations/ImageReveal';
import { Reveal } from '@/components/animations/Reveal';
import { Cta } from '@/components/ui/Cta';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MediaImage } from '@/components/ui/MediaImage';
import { Section } from '@/components/ui/Section';
import type { HomePage } from '@/types/content';

type ServicesProps = { services: NonNullable<HomePage['services']> };

/** Text panel overlapping a large image, then the capabilities as a ruled index. */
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
          <ol className="mt-20 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-28 lg:grid-cols-4">
            {services.items.map((service, index) => (
              <Reveal
                as="li"
                key={service.id}
                delay={index * 0.08}
                className="relative border-t border-foreground pt-6"
              >
                <span aria-hidden="true" className="absolute -top-px left-0 h-0.5 w-12 bg-accent" />
                <p className="text-label text-muted">{String(index + 1).padStart(2, '0')}</p>
                <h3 className="mt-4 font-serif text-title-sm">{service.title}</h3>
                <p className="mt-3 whitespace-pre-line text-muted">{service.summary}</p>
              </Reveal>
            ))}
          </ol>
        )}
      </div>
    </Section>
  );
}
