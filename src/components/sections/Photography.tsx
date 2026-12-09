'use client';

import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import Link from 'next/link';
import { useState } from 'react';

import { ImageReveal } from '@/components/animations/ImageReveal';
import { Cta } from '@/components/ui/Cta';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MediaImage } from '@/components/ui/MediaImage';
import { motion } from '@/config/design-tokens';
import { PHOTOGRAPHY_ANCHOR } from '@/config/sections';
import type { Photograph } from '@/types/content';
import { cn } from '@/utils/cn';

const fade = { duration: motion.duration.base, ease: motion.ease.out };

/**
 * One photo collection at a time: cover photo left, text panel cut into it.
 * Visitors switch collections with the pager (no auto-rotation); the photo,
 * title and button open the collection's page.
 */
export function Photography({ photographs }: { photographs: Photograph[] }) {
  const [index, setIndex] = useState(0);
  const current = photographs[index];
  if (!current) return null;
  const { image } = current;
  // The frame is square: portrait photos without a focus point (Studio hotspot)
  // keep their upper part — usually the faces — instead of the middle.
  const isPortrait = Boolean(image.width && image.height && image.height > image.width);
  const framed =
    image.objectPosition || !isPortrait ? image : { ...image, objectPosition: '50% 15%' };

  return (
    <div className="container-page">
      <section
        id={PHOTOGRAPHY_ANCHOR}
        // Keep the section clear of the fixed header when jumped to from the menu.
        className="grid-editorial scroll-mt-24 items-center md:scroll-mt-32"
        aria-roledescription="carousel"
        aria-label="Photography"
      >
        <ImageReveal className="col-span-12 aspect-square md:col-span-8 lg:col-span-6 lg:col-start-1 lg:row-start-1">
          <AnimatePresence initial={false}>
            <m.div
              key={current.id}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={fade}
            >
              {/* Same destination as the title link; hidden from the tab order to avoid a duplicate stop. */}
              <Link href={current.href} tabIndex={-1} aria-hidden="true" className="group/img">
                <MediaImage
                  media={framed}
                  sizes="(min-width: 1200px) 45vw, (min-width: 900px) 66vw, 100vw"
                  className="transition-transform duration-[1.2s] ease-out group-hover/img:scale-[1.04]"
                />
              </Link>
            </m.div>
          </AnimatePresence>
        </ImageReveal>

        <div className="relative z-10 col-span-12 bg-background pt-10 md:col-span-10 lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:py-16 lg:pl-12">
          <Eyebrow>Photography</Eyebrow>
          <div aria-live="polite" className="grid">
            <AnimatePresence initial={false} mode="popLayout">
              <m.div
                key={current.id}
                className="col-start-1 row-start-1"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={fade}
              >
                {current.quote && <p className="mb-4 text-label text-muted">{current.title}</p>}
                <h2 className="font-serif text-quote text-balance">
                  <Link
                    href={current.href}
                    className="transition-colors duration-500 hover:text-accent"
                  >
                    {current.quote ?? current.title}
                  </Link>
                </h2>
                {current.caption && (
                  <p className="mt-6 max-w-xl whitespace-pre-line text-muted">{current.caption}</p>
                )}
                <Cta
                  href={current.href}
                  className="mt-8"
                  aria-label={`View collection: ${current.title}`}
                >
                  View collection
                </Cta>
              </m.div>
            </AnimatePresence>
          </div>

          {photographs.length > 1 && (
            <div className="mt-10 flex gap-2" role="group" aria-label="Choose photograph">
              {photographs.map((photo, i) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Photograph ${i + 1} of ${photographs.length}: ${photo.title}`}
                  aria-current={i === index}
                  className="group flex size-11 items-center justify-center"
                >
                  <span
                    className={cn(
                      'block h-0.5 transition-all duration-300 ease-out',
                      i === index
                        ? 'w-10 bg-accent'
                        : 'w-5 bg-muted group-hover:w-8 group-hover:bg-foreground',
                    )}
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
