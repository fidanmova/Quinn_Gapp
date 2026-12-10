import Image from 'next/image';

import type { Media } from '@/types/content';
import { cn } from '@/utils/cn';

type MediaImageProps = {
  media: Media;
  /** Rendered width per breakpoint, e.g. "(min-width: 900px) 50vw, 100vw". Required for good srcsets. */
  sizes: string;
  priority?: boolean;
  /**
   * `cover` (default) fills the frame and crops; `contain` shows the whole
   * image inside the frame (posters, artworks), on the frame's background.
   */
  fit?: 'cover' | 'contain';
  /**
   * With `contain`: fill the space around the image with a blurred copy of it,
   * a lime glow and fading lime lines, so frame and image read as one.
   * Used for the featured (first) exhibition only.
   */
  ambient?: boolean;
  /**
   * Serve the uploaded file as-is (no resizing/recompression): for very tall
   * images such as case study pages, which the optimizer can't encode and
   * whose small text must stay sharp.
   */
  original?: boolean;
  className?: string;
};

/**
 * Fills its parent, which owns the aspect ratio (`aspect-[3/2]` etc.) — this
 * keeps cropping consistent no matter the source image. Respects the Sanity hotspot.
 */
export function MediaImage({
  media,
  sizes,
  priority = false,
  fit = 'cover',
  ambient = false,
  original = false,
  className,
}: MediaImageProps) {
  const isStatic = typeof media.src !== 'string';
  const hasBlur = isStatic || Boolean(media.blurDataURL);

  const image = (
    <Image
      src={media.src}
      alt={media.alt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder={hasBlur ? 'blur' : 'empty'}
      blurDataURL={media.blurDataURL}
      unoptimized={original || (typeof media.src === 'string' && media.src.endsWith('.svg'))}
      className={cn(fit === 'contain' ? 'object-contain' : 'object-cover', className)}
      // The hotspot positions a crop; a contained image is shown whole, centred.
      style={
        fit === 'cover' && media.objectPosition
          ? { objectPosition: media.objectPosition }
          : undefined
      }
    />
  );

  if (fit === 'cover' || !ambient) return image;

  return (
    <>
      {/* Ambient backdrop: the same image, tiny (it is blurred anyway), scaled to hide blurred edges. */}
      <Image
        src={media.src}
        alt=""
        aria-hidden="true"
        fill
        sizes="96px"
        unoptimized={typeof media.src === 'string' && media.src.endsWith('.svg')}
        className="scale-125 object-cover opacity-90 blur-3xl"
      />
      {/* Light tone toward the section colour so the image stays the focus. */}
      <span aria-hidden="true" className="absolute inset-0 bg-background/20" />
      {/* Soft lime glow from behind the image, so it seems lit from within the frame. */}
      <span aria-hidden="true" className="absolute inset-0 frame-glow blur-xl" />
      {/* Lime linework, strongest beside the image and dissolving toward the frame edges. */}
      <span
        aria-hidden="true"
        className="absolute inset-0 frame-lines frame-fade opacity-80 blur-[0.6px]"
      />
      {image}
    </>
  );
}
