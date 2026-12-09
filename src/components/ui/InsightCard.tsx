import Link from 'next/link';
import { useId } from 'react';

import { ImageReveal } from '@/components/animations/ImageReveal';
import type { Insight } from '@/types/content';
import { cn } from '@/utils/cn';

import { MediaImage } from './MediaImage';

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

type InsightCardProps = {
  insight: Insight;
  /** `feature`: large stacked card. `compact`: thumbnail beside text. */
  variant?: 'feature' | 'compact';
  sizes: string;
  className?: string;
};

export function InsightCard({ insight, variant = 'feature', sizes, className }: InsightCardProps) {
  const titleId = useId();
  const isFeature = variant === 'feature';

  return (
    <Link
      href={insight.href}
      aria-labelledby={titleId}
      className={cn(
        'group/card focus-visible:outline-offset-8',
        isFeature ? 'block' : 'grid grid-cols-[2fr_3fr] items-start gap-5 md:gap-8',
        className,
      )}
    >
      <ImageReveal className={isFeature ? 'aspect-[16/11]' : 'aspect-[4/3]'}>
        <MediaImage
          media={insight.image}
          sizes={sizes}
          className="transition-transform duration-[1.2s] ease-out group-hover/card:scale-[1.04]"
        />
      </ImageReveal>
      <div className={cn(isFeature && 'mt-6 md:mt-8')}>
        <p className="flex flex-wrap gap-x-3 text-label text-muted">
          <span className="text-foreground">{insight.category}</span>
          {insight.publishedAt && (
            <time dateTime={insight.publishedAt}>
              {dateFormatter.format(new Date(insight.publishedAt))}
            </time>
          )}
        </p>
        <h3
          id={titleId}
          className={cn(
            'mt-3 font-serif',
            // Accent text only at sizes large enough for its 3.4:1 contrast on white.
            isFeature
              ? 'max-w-2xl text-title transition-colors duration-500 group-hover/card:text-accent'
              : 'text-title-sm decoration-accent decoration-2 underline-offset-4 group-hover/card:underline',
          )}
        >
          {insight.title}
        </h3>
        {isFeature && insight.excerpt && (
          <p className="mt-3 max-w-xl whitespace-pre-line text-muted">{insight.excerpt}</p>
        )}
      </div>
    </Link>
  );
}
