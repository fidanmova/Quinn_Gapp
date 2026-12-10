import Link from 'next/link';
import { PortableText, type PortableTextComponents } from 'next-sanity';

import type { RichTextContent, RichTextImage } from '@/types/content';
import { cn } from '@/utils/cn';
import { isExternal } from '@/utils/navigation';

import { MediaImage } from './MediaImage';

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => <h2 className="mt-16 font-serif text-title font-semibold">{children}</h2>,
    h3: ({ children }) => (
      <h3 className="mt-12 font-serif text-title-sm font-semibold">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-12 border-l-2 border-accent pl-6 font-serif text-quote">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc space-y-2 pl-6">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal space-y-2 pl-6">{children}</ol>,
  },
  marks: {
    link: ({ value, children }) => {
      const href = (value as { href?: string } | undefined)?.href ?? '#';
      const classes = 'underline decoration-accent decoration-2 underline-offset-4';
      return isExternal(href) ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      ) : (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    },
  },
  types: {
    // Shown whole, at the image's own ratio (3:2 when the size is unknown).
    richTextImage: ({ value: { media } }: { value: RichTextImage }) => (
      <figure className="my-12">
        <div
          className={cn('relative', !(media.width && media.height) && 'aspect-[3/2]')}
          style={
            media.width && media.height
              ? { aspectRatio: `${media.width} / ${media.height}` }
              : undefined
          }
        >
          <MediaImage media={media} sizes="(min-width: 1100px) 1024px, 100vw" />
        </div>
        {media.alt && <figcaption className="mt-3 text-sm text-muted">{media.alt}</figcaption>}
      </figure>
    ),
  },
};

/** Editorial long-form text from Sanity (`richText` fields). */
export function RichText({ value, className }: { value: RichTextContent; className?: string }) {
  return (
    <div
      className={cn(
        'space-y-6 text-body [&_p]:whitespace-pre-line [&>:first-child]:mt-0',
        className,
      )}
    >
      <PortableText value={value} components={components} />
    </div>
  );
}
