import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Reveal } from '@/components/animations/Reveal';
import { TextReveal } from '@/components/animations/TextReveal';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { Cta } from '@/components/ui/Cta';
import { LinkEmbed } from '@/components/ui/LinkEmbed';
import { MediaImage } from '@/components/ui/MediaImage';
import { Section } from '@/components/ui/Section';
import { PUBLICATIONS_ANCHOR } from '@/config/sections';
import { getPublication, getPublicationSlugs } from '@/lib/content/publications';
import type { Media, PublishedMaterial } from '@/types/content';
import { cn } from '@/utils/cn';

/**
 * Publication page (`/publications/<slug>`): label, line and name, then its
 * links shown on the page, then the materials published about it (each links out).
 */
export async function generateStaticParams() {
  const slugs = await getPublicationSlugs();
  // Cache Components needs at least one param to build. Until publications exist
  // in Sanity, prerender a reserved slug (it renders as not found).
  return (slugs.length ? slugs : ['_none']).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/publications/[slug]'>): Promise<Metadata> {
  const publication = await getPublication((await params).slug);
  if (!publication) return {};
  return { title: publication.name, openGraph: { title: publication.name } };
}

export default async function PublicationPage({ params }: PageProps<'/publications/[slug]'>) {
  const publication = await getPublication((await params).slug);
  if (!publication) notFound();

  return (
    <article>
      <Section tone="dark" className="pt-24 pb-10 md:pt-32 md:pb-14">
        <div className="container-page">
          <p className="text-label">{publication.label ?? 'Publications'}</p>
          {publication.subtitle && (
            <p className="mt-4 max-w-4xl animate-reveal-fade text-lead text-muted">
              {publication.subtitle}
            </p>
          )}
          <TextReveal
            as="h1"
            text={publication.name}
            trigger="mount"
            delay={0.1}
            className="mt-4 max-w-5xl font-serif text-headline-lg font-semibold text-balance text-accent"
          />
        </div>
      </Section>

      {/* Uploaded image (e.g. an article screenshot), shown whole; opens the first link when there is one. */}
      {publication.preview && (
        <Section tone="dark" className="pb-16 md:pb-24">
          <div className="container-page">
            <Reveal>
              {publication.preview.href ? (
                <a
                  href={publication.preview.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/card block focus-visible:outline-offset-8"
                >
                  <PreviewImage image={publication.preview.image} />
                  <span className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
                    <span className="text-label text-muted">{publication.preview.host}</span>
                    <Cta as="span" variant="text">
                      Read the article
                    </Cta>
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <PreviewImage image={publication.preview.image} />
              )}
            </Reveal>
          </div>
        </Section>
      )}

      {/* The links themselves, shown on the page (or as cards where a site doesn't allow it). */}
      {publication.links.length > 0 && (
        <Section tone="dark" className="pb-16 md:pb-24">
          <div className="container-page flex flex-col gap-12 md:gap-16">
            {publication.links.map((link, index) => (
              <Reveal key={`${index}-${link.url}`}>
                <LinkEmbed link={link} title={`${publication.name}, link ${index + 1}`} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      <Section tone="dark" className="pb-16 md:pb-24">
        <div className="container-page">
          {publication.articles.length > 0 && (
            <Reveal as="section" aria-label="Published materials">
              <h2 className="mb-6 text-label md:mb-8">Published materials</h2>
              <ul className="border-b border-divider">
                {publication.articles.map((article) => (
                  <li key={article.id} className="border-t border-divider">
                    <Material article={article} />
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <div
            className={
              publication.articles.length > 0
                ? 'mt-16 border-t border-divider pt-10 md:mt-24'
                : 'border-t border-divider pt-10'
            }
          >
            <Cta href={`/#${PUBLICATIONS_ANCHOR}`} variant="text">
              All publications
            </Cta>
          </div>
        </div>
      </Section>
    </article>
  );
}

/** One row: source line ("STERN | 48/21 | 2021") and title; links out (new tab) when there is a link. */
function Material({ article }: { article: PublishedMaterial }) {
  const content = (
    <>
      <span className="min-w-0">
        {article.source && <span className="block text-label text-muted">{article.source}</span>}
        <span className="mt-2 block font-serif text-title-sm transition-colors duration-500 group-hover/row:text-accent">
          {article.title}
        </span>
      </span>
      {article.href && (
        <ArrowIcon className="mt-1 size-4 shrink-0 text-accent transition-transform duration-500 ease-out group-hover/row:translate-x-1" />
      )}
    </>
  );
  const rowClasses = 'flex items-start justify-between gap-6 py-6 md:py-8';

  return article.href ? (
    <a
      href={article.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/row ${rowClasses}`}
    >
      {content}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <div className={rowClasses}>{content}</div>
  );
}

/**
 * The whole image, never cropped: the frame takes the image's own proportions,
 * at most about the screen's height (centred), so tall screenshots stay readable.
 */
function PreviewImage({ image }: { image: Media }) {
  const ratio = image.width && image.height ? image.width / image.height : undefined;
  return (
    <span
      className={cn(
        'relative mx-auto block overflow-hidden border border-divider bg-surface',
        !ratio && 'h-[85svh]',
      )}
      style={
        ratio
          ? {
              aspectRatio: `${image.width} / ${image.height}`,
              width: `min(100%, ${85 * ratio}svh)`,
            }
          : undefined
      }
    >
      <MediaImage
        media={image}
        fit={ratio ? 'cover' : 'contain'}
        sizes="(min-width: 1440px) 1360px, 100vw"
        className="transition-transform duration-[1.2s] ease-out group-hover/card:scale-[1.02]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-lime opacity-0 mix-blend-multiply transition-opacity duration-500 ease-standard group-hover/card:opacity-60"
      />
    </span>
  );
}
