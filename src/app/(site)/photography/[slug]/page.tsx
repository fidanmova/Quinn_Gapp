import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { TextReveal } from '@/components/animations/TextReveal';
import { Cta } from '@/components/ui/Cta';
import { GalleryCarousel } from '@/components/ui/GalleryCarousel';
import { RichText } from '@/components/ui/RichText';
import { Section } from '@/components/ui/Section';
import { PHOTOGRAPHY_ANCHOR } from '@/config/sections';
import { getPhotoCollection, getPhotoCollectionSlugs } from '@/lib/content/photography';
import type { PhotoCollectionDetail } from '@/types/content';

/**
 * Photo collection page (`/photography/<slug>`): the project name and text in
 * a compact header, then its photos one large frame at a time.
 */
export async function generateStaticParams() {
  const slugs = await getPhotoCollectionSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/photography/[slug]'>): Promise<Metadata> {
  const collection = await getPhotoCollection((await params).slug);
  if (!collection) return {};
  const title = projectName(collection);
  return {
    title,
    description: collection.caption,
    openGraph: { title, description: collection.caption },
  };
}

/** The page heading: the project's category line ("Documentary | Photojournalism"), else its title. */
const projectName = (collection: PhotoCollectionDetail) => collection.details || collection.title;

export default async function PhotoCollectionPage({ params }: PageProps<'/photography/[slug]'>) {
  const collection = await getPhotoCollection((await params).slug);
  if (!collection) notFound();
  const hasText = Boolean(collection.caption) || collection.body.length > 0;

  return (
    <article>
      {/* Compact header: project name left, its text beside it, so the photos come right after. */}
      <Section tone="dark" className="pt-24 pb-10 md:pt-32 md:pb-14">
        <div className="container-page grid-editorial items-end gap-y-6">
          <div className={hasText ? 'col-span-12 lg:col-span-7' : 'col-span-12'}>
            <p className="text-label">Photography</p>
            <TextReveal
              as="h1"
              text={projectName(collection)}
              trigger="mount"
              delay={0.1}
              className="mt-4 font-serif text-headline-lg font-semibold text-balance text-accent"
            />
          </div>
          {hasText && (
            <div className="col-span-12 max-w-xl animate-reveal-fade text-muted [--reveal-delay:0.3s] lg:col-span-5">
              {collection.caption && <p className="whitespace-pre-line">{collection.caption}</p>}
              {collection.body.length > 0 && (
                <RichText
                  value={collection.body}
                  className={collection.caption ? 'mt-4' : undefined}
                />
              )}
            </div>
          )}
        </div>
      </Section>

      {/* One large photo at a time, shown whole; arrows (or swipe) go through them all. */}
      <Section tone="dark" className="pb-16 md:pb-24">
        <div className="container-page">
          <GalleryCarousel
            layout="single"
            items={
              collection.gallery.length > 0
                ? collection.gallery
                : [{ kind: 'image', id: 'cover', media: collection.image }]
            }
            label="Photos"
          />

          <div className="mt-16 border-t border-divider pt-10 md:mt-24">
            <Cta href={`/#${PHOTOGRAPHY_ANCHOR}`} variant="text">
              All photography
            </Cta>
          </div>
        </div>
      </Section>
    </article>
  );
}
