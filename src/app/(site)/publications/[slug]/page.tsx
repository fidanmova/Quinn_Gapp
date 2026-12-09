import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Reveal } from '@/components/animations/Reveal';
import { TextReveal } from '@/components/animations/TextReveal';
import { ArrowIcon } from '@/components/ui/ArrowIcon';
import { Cta } from '@/components/ui/Cta';
import { LinkEmbed } from '@/components/ui/LinkEmbed';
import { Section } from '@/components/ui/Section';
import { PUBLICATIONS_ANCHOR } from '@/config/sections';
import { getPublication, getPublicationSlugs } from '@/lib/content/publications';
import type { PublishedMaterial } from '@/types/content';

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
