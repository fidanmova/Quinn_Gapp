import Link from 'next/link';
import { useId, type ReactNode } from 'react';

import { ImageReveal } from '@/components/animations/ImageReveal';
import type { Media } from '@/types/content';
import { cn } from '@/utils/cn';

import { Cta } from './Cta';
import { MediaImage } from './MediaImage';

type EditorialCardProps = {
  href: string;
  image: Media;
  title: string;
  /** Small uppercase line above the title. */
  eyebrow?: ReactNode;
  /** Muted line under the title (dates, place, …). */
  meta?: ReactNode;
  summary?: string;
  ctaLabel: string;
  /** `contain` shows the whole image (posters) instead of cropping it to the frame. */
  imageFit?: 'cover' | 'contain';
  /** Rendered image width, for `next/image` srcsets. */
  sizes: string;
  className?: string;
};

/**
 * Editorial teaser — the whole card is one link (image included). On hover the
 * image takes an accent multiply wash and drifts closer, the title turns accent
 * and the button fills.
 */
export function EditorialCard({
  href,
  image,
  title,
  eyebrow,
  meta,
  summary,
  ctaLabel,
  imageFit = 'cover',
  sizes,
  className,
}: EditorialCardProps) {
  const titleId = useId();

  return (
    <Link
      href={href}
      aria-labelledby={titleId}
      className={cn('group/card block focus-visible:outline-offset-8', className)}
    >
      <ImageReveal className={cn('aspect-[3/2]', imageFit === 'contain' && 'bg-surface')}>
        <MediaImage
          media={image}
          sizes={sizes}
          fit={imageFit}
          className="transition-transform duration-[1.2s] ease-out group-hover/card:scale-[1.04]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-lime opacity-0 mix-blend-multiply transition-opacity duration-500 ease-standard group-hover/card:opacity-90"
        />
      </ImageReveal>
      {eyebrow && <p className="mt-6 text-label md:mt-8">{eyebrow}</p>}
      <h3
        id={titleId}
        className={cn(
          'max-w-xl font-serif text-title transition-colors duration-500 group-hover/card:text-accent',
          eyebrow ? 'mt-3' : 'mt-6 md:mt-8',
        )}
      >
        {title}
      </h3>
      {meta && <p className="mt-2 text-muted">{meta}</p>}
      {summary && <p className="mt-3 max-w-xl whitespace-pre-line text-muted">{summary}</p>}
      <Cta as="span" className="mt-6">
        {ctaLabel}
      </Cta>
    </Link>
  );
}
