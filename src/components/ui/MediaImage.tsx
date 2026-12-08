import Image from 'next/image';

import type { Media } from '@/types/content';
import { cn } from '@/utils/cn';

type MediaImageProps = {
  media: Media;
  /** Rendered width per breakpoint, e.g. "(min-width: 900px) 50vw, 100vw". Required for good srcsets. */
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * Fills its parent, which owns the aspect ratio (`aspect-[3/2]` etc.) — this
 * keeps cropping consistent no matter the source image. Respects the Sanity hotspot.
 */
export function MediaImage({ media, sizes, priority = false, className }: MediaImageProps) {
  const isStatic = typeof media.src !== 'string';
  const hasBlur = isStatic || Boolean(media.blurDataURL);

  return (
    <Image
      src={media.src}
      alt={media.alt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder={hasBlur ? 'blur' : 'empty'}
      blurDataURL={media.blurDataURL}
      unoptimized={typeof media.src === 'string' && media.src.endsWith('.svg')}
      className={cn('object-cover', className)}
      style={media.objectPosition ? { objectPosition: media.objectPosition } : undefined}
    />
  );
}
