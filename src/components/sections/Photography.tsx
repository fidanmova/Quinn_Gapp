'use client';

import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import { useState } from 'react';

import { ImageReveal } from '@/components/animations/ImageReveal';
import { MediaImage } from '@/components/ui/MediaImage';
import { motion } from '@/config/design-tokens';
import type { Testimonial } from '@/types/content';
import { cn } from '@/utils/cn';

const fade = { duration: motion.duration.base, ease: motion.ease.out };

/**
 * One testimonial at a time: image left, quote panel cut into it. Visitors
 * switch quotes with the pager (no auto-rotation, so reading is never interrupted).
 */
export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];
  if (!current) return null;
  const image = current.image ?? testimonials.find((t) => t.image)?.image;

  return (
    <div className="container-page">
      <section
        className="grid-editorial items-center"
        aria-roledescription="carousel"
        aria-label="Testimonials"
      >
        {image && (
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
                <MediaImage
                  media={image}
                  sizes="(min-width: 1200px) 45vw, (min-width: 900px) 66vw, 100vw"
                />
              </m.div>
            </AnimatePresence>
          </ImageReveal>
        )}

        <div
          className={cn(
            'relative z-10 col-span-12 bg-background pt-10 md:col-span-10 lg:row-start-1 lg:py-16 lg:pl-12',
            image ? 'lg:col-span-7 lg:col-start-6' : 'lg:col-span-10 lg:col-start-2',
          )}
        >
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
                <figure>
                  <blockquote className="font-serif text-quote">
                    {/* Hanging opening quote keeps the text block's left edge clean. */}
                    <p className="-indent-[0.42em] whitespace-pre-line">“{current.quote}”</p>
                  </blockquote>
                  <figcaption className="mt-8">
                    <p className="text-label">{current.author}</p>
                    <p className="mt-1 text-label text-muted">{current.role}</p>
                  </figcaption>
                </figure>
              </m.div>
            </AnimatePresence>
          </div>

          {testimonials.length > 1 && (
            <div className="mt-10 flex gap-2" role="group" aria-label="Choose testimonial">
              {testimonials.map((testimonial, i) => (
                <button
                  key={testimonial.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Testimonial ${i + 1} of ${testimonials.length}: ${testimonial.author}`}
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
