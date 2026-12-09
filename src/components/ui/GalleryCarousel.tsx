'use client';

import { useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';

import type { GalleryItem } from '@/types/content';
import { cn } from '@/utils/cn';

import { ImageReveal } from '@/components/animations/ImageReveal';

import { ArrowIcon } from './ArrowIcon';
import { MediaImage } from './MediaImage';

type GalleryCarouselProps = {
  items: GalleryItem[];
  /** Visible heading for the row; also names the carousel for assistive tech. */
  label: string;
  /**
   * `row`: 3 visible on desktop (exhibitions). `single`: one large frame at a
   * time with the whole image shown uncropped and a counter (photography).
   */
  layout?: 'row' | 'single';
};

/**
 * Horizontal row of images and videos: 3 visible on desktop (2 tablet, 1 + a
 * peek on phones), as many as the editor adds. Native scroll-snap does the
 * scrolling (swipe, trackpad, keyboard). Lime arrow buttons sit on the row's
 * edges and fade out when there is nothing further that way; a lime marker on
 * the line below shows where you are. Images reveal as they scroll into view
 * and take the lime hover wash used across the site. The `single` layout shows
 * one photo at a time, uncropped, so photographs are seen whole.
 */
export function GalleryCarousel({ items, label, layout = 'row' }: GalleryCarouselProps) {
  const single = layout === 'single';
  const trackRef = useRef<HTMLUListElement>(null);
  const reduceMotion = useReducedMotion();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(items.length > 1);
  /** Visible part of the row, as fractions of its full width (for the position marker). */
  const [view, setView] = useState({ start: 0, size: 1 });
  /** Slide in view (single layout counter). */
  const [current, setCurrent] = useState(0);

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 4);
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
    setView({
      start: track.scrollLeft / track.scrollWidth,
      size: Math.min(1, track.clientWidth / track.scrollWidth),
    });
    const slide = track.querySelector('li');
    if (slide) {
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      setCurrent(Math.round(track.scrollLeft / (slide.offsetWidth + gap)));
    }
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const frame = requestAnimationFrame(updateArrows);
    track.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', updateArrows);
      window.removeEventListener('resize', updateArrows);
    };
  }, [updateArrows]);

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    const slide = track?.querySelector('li');
    if (!track || !slide) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (slide.offsetWidth + gap),
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const arrowClasses = cn(
    'absolute top-1/2 z-10 hidden size-14 items-center justify-center bg-lime text-ink md:flex',
    'transition-[opacity,transform,background-color,color] duration-300 ease-out',
    'hover:bg-ink hover:text-lime focus-visible:bg-ink focus-visible:text-lime',
    'disabled:pointer-events-none disabled:opacity-0',
  );

  return (
    <section aria-roledescription="carousel" aria-label={label}>
      <p className="mb-8 text-label md:mb-10">{label}</p>

      <div className="relative">
        <ul
          ref={trackRef}
          tabIndex={0}
          aria-label={`${label}: ${items.length} items, scroll sideways`}
          className="-mx-5 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-5 overflow-x-auto px-5 focus-visible:outline-offset-4 md:mx-0 md:scroll-px-0 md:gap-8 md:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, index) => (
            <li
              key={item.id}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${items.length}`}
              className={cn(
                'shrink-0 snap-start',
                single
                  ? 'basis-full'
                  : 'basis-[85%] sm:basis-[calc((100%-1.25rem)/2)] md:basis-[calc((100%-2rem)/2)] lg:basis-[calc((100%-4rem)/3)]',
              )}
            >
              <GallerySlide item={item} delay={single ? 0 : (index % 3) * 0.12} single={single} />
            </li>
          ))}
        </ul>

        {items.length > 1 && (
          <>
            {/* On the row's edges, half over the images (inside the frame for `single`), vertically centred. */}
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={!canPrev}
              aria-label="Previous"
              className={cn(
                arrowClasses,
                '-translate-y-1/2',
                single ? 'left-4' : 'left-0 -translate-x-1/2',
              )}
            >
              <ArrowIcon className="size-5 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={!canNext}
              aria-label="Next"
              className={cn(
                arrowClasses,
                '-translate-y-1/2',
                single ? 'right-4' : 'right-0 translate-x-1/2',
              )}
            >
              <ArrowIcon className="size-5" />
            </button>
          </>
        )}
      </div>

      {single && items.length > 1 && (
        <p aria-live="polite" className="mt-6 text-label text-muted">
          <span className="text-accent">{current + 1}</span> / {items.length}
        </p>
      )}

      {!single && view.size < 1 && (
        /* Position marker: the lime bar covers the part of the row in view. */
        <div aria-hidden="true" className="relative mt-8 h-px bg-divider md:mt-10">
          <span
            className="absolute -top-px h-[3px] bg-lime transition-[left,width] duration-300 ease-out"
            style={{ left: `${view.start * 100}%`, width: `${view.size * 100}%` }}
          />
        </div>
      )}
    </section>
  );
}

function GallerySlide({
  item,
  delay,
  single,
}: {
  item: GalleryItem;
  delay: number;
  single: boolean;
}) {
  // `single`: a tall frame sized to the screen; the photo is shown whole inside it.
  const frame = single
    ? 'relative h-[75svh] min-h-80 overflow-hidden bg-surface'
    : 'relative aspect-[4/3] overflow-hidden bg-surface';
  const sizes = single
    ? '(min-width: 1440px) 1360px, 100vw'
    : '(min-width: 1200px) 33vw, (min-width: 600px) 50vw, 85vw';

  if (item.kind === 'image' && single) {
    return (
      <figure>
        <ImageReveal delay={delay} className="h-[75svh] min-h-80 bg-surface">
          <MediaImage media={item.media} sizes={sizes} fit="contain" />
        </ImageReveal>
        {item.caption && (
          <figcaption className="mt-3 text-sm text-muted">{item.caption}</figcaption>
        )}
      </figure>
    );
  }

  if (item.kind === 'image') {
    return (
      <figure className="group/slide">
        {/* Reveals as it scrolls into view (also sideways), with the site's lime hover wash. */}
        <ImageReveal delay={delay} className="aspect-[4/3] bg-surface">
          <MediaImage
            media={item.media}
            sizes={sizes}
            className="transition-transform duration-[1.2s] ease-out group-hover/slide:scale-[1.04]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-lime opacity-0 mix-blend-multiply transition-opacity duration-500 ease-standard group-hover/slide:opacity-90"
          />
        </ImageReveal>
        {item.caption && (
          <figcaption className="mt-3 text-sm text-muted">{item.caption}</figcaption>
        )}
      </figure>
    );
  }

  const title = item.caption || 'Video';
  const poster = typeof item.poster?.src === 'string' ? item.poster.src : item.poster?.src.src;

  return (
    <figure>
      <div className={cn(frame, 'bg-black')}>
        {item.embedUrl ? (
          <iframe
            src={item.embedUrl}
            title={title}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          item.file && (
            <video
              controls
              playsInline
              preload="metadata"
              poster={poster}
              aria-label={title}
              className="absolute inset-0 size-full object-contain"
            >
              <source src={item.file.url} type={item.file.mimeType} />
            </video>
          )
        )}
      </div>
      {item.caption && <figcaption className="mt-3 text-sm text-muted">{item.caption}</figcaption>}
    </figure>
  );
}
