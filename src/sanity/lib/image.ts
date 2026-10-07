import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url';

import { dataset, projectId } from '@/sanity/env';

const builder = createImageUrlBuilder({ projectId, dataset });

/**
 * Build a Sanity CDN URL for an image (respects crop/hotspot).
 * Render with `Image` from `next-sanity/image`, which optimizes via the
 * Sanity CDN without needing `images.remotePatterns`.
 *
 * @example
 * <Image src={urlFor(image).width(1200).url()} alt={image.alt} width={1200} height={800} />
 */
export function urlFor(source: SanityImageSource) {
  return builder.image(source).auto('format');
}
