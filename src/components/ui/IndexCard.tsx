import Link from 'next/link';
import { useId } from 'react';

import { cn } from '@/utils/cn';

import { Cta } from './Cta';

type IndexCardProps = {
  href: string;
  /** 1-based position, shown as "01", "02", … */
  index: number;
  title: string;
  /** Small uppercase line under the title. */
  meta?: string;
  summary?: string;
  ctaLabel: string;
  className?: string;
};

/**
 * Numbered entry in a ruled index (hairline rule with a short accent mark).
 * The whole card is one link; on hover the title turns accent and the arrow slides.
 */
export function IndexCard({
  href,
  index,
  title,
  meta,
  summary,
  ctaLabel,
  className,
}: IndexCardProps) {
  const titleId = useId();

  return (
    <Link
      href={href}
      aria-labelledby={titleId}
      className={cn(
        'group/card relative flex h-full flex-col border-t border-foreground pt-6 focus-visible:outline-offset-8',
        className,
      )}
    >
      <span aria-hidden="true" className="absolute -top-px left-0 h-0.5 w-12 bg-accent" />
      <span aria-hidden="true" className="text-label text-muted">
        {String(index).padStart(2, '0')}
      </span>
      <h3
        id={titleId}
        className="mt-4 font-serif text-title-sm transition-colors duration-500 group-hover/card:text-accent"
      >
        {title}
      </h3>
      {meta && <p className="mt-2 text-label">{meta}</p>}
      {summary && <p className="mt-3 whitespace-pre-line text-muted">{summary}</p>}
      <Cta as="span" variant="text" className="mt-auto pt-6">
        {ctaLabel}
      </Cta>
    </Link>
  );
}
