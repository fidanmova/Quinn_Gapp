import { ImageReveal } from '@/components/animations/ImageReveal';
import { Parallax } from '@/components/animations/Parallax';
import { TextReveal } from '@/components/animations/TextReveal';
import { MediaImage } from '@/components/ui/MediaImage';
import { Section } from '@/components/ui/Section';
import type { HomePage } from '@/types/content';

/**
 * Editorial hero: a frame-filling condensed headline that overlaps an
 * image bleeding off the right edge (desktop), or sits above it (mobile/tablet).
 */
export function Hero({ hero }: { hero: HomePage['hero'] }) {
  return (
    <Section tone="light" className="overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-36">
      <div className="container-page flex flex-col">
        <Parallax
          range="exit"
          distance={120}
          className="order-2 mt-8 -mr-5 md:-mr-10 lg:order-1 lg:mt-0 lg:-mr-20 lg:ml-[41.6667%]"
        >
          <ImageReveal trigger="mount" delay={0.15} className="aspect-[4/3] md:aspect-[16/10]">
            <MediaImage media={hero.image} priority sizes="(min-width: 1200px) 60vw, 100vw" />
          </ImageReveal>
        </Parallax>

        <TextReveal
          as="h1"
          text={hero.headline}
          trigger="mount"
          delay={0.35}
          stagger={0.08}
          className="relative order-1 text-display text-accent lg:order-2 lg:-mt-[16vw] lg:mix-blend-multiply 2xl:-mt-[15rem]"
        />

        {(hero.eyebrow || hero.intro) && (
          <div className="order-3 mt-10 grid-editorial animate-reveal-fade gap-y-4 [--reveal-delay:0.9s] md:mt-16 lg:mt-20">
            {hero.eyebrow && (
              <p className="col-span-12 text-label whitespace-pre-line md:col-span-4 lg:col-span-5">
                {hero.eyebrow}
              </p>
            )}
            {hero.intro && (
              <p className="col-span-12 max-w-xl text-lead whitespace-pre-line md:col-span-8 lg:col-span-6 lg:col-start-7">
                {hero.intro}
              </p>
            )}
          </div>
        )}
      </div>
    </Section>
  );
}
