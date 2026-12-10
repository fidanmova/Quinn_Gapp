import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Reveal } from '@/components/animations/Reveal';
import { TextReveal } from '@/components/animations/TextReveal';
import { Cta } from '@/components/ui/Cta';
import { FigmaEmbed } from '@/components/ui/FigmaEmbed';
import { MediaImage } from '@/components/ui/MediaImage';
import { RichText } from '@/components/ui/RichText';
import { Section } from '@/components/ui/Section';
import { getDigitalProduct, getDigitalProductSlugs } from '@/lib/content/digitalProducts';
import type { Media } from '@/types/content';
import { cn } from '@/utils/cn';

/**
 * Digital product page (`/digital-design/<slug>`): the project text, then its
 * Figma prototype embedded so it can be clicked through on the site.
 */
export async function generateStaticParams() {
  const slugs = await getDigitalProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/digital-design/[slug]'>): Promise<Metadata> {
  const product = await getDigitalProduct((await params).slug);
  if (!product) return {};
  const title = product.tagline ? `${product.title} | ${product.tagline}` : product.title;
  return {
    title,
    description: product.excerpt,
    openGraph: { title, description: product.excerpt },
  };
}

export default async function DigitalProductPage({ params }: PageProps<'/digital-design/[slug]'>) {
  const product = await getDigitalProduct((await params).slug);
  if (!product) notFound();

  return (
    <article>
      {/* Compact header, so the prototype is in view on arrival. */}
      <Section tone="dark" className="pt-24 pb-8 md:pt-32 md:pb-10">
        <div className="container-page">
          <div className="grid-editorial items-end gap-y-5">
            <div className="col-span-12 lg:col-span-7">
              <p className="text-label">
                Digital Design
                {product.tagline && <span className="text-muted"> · {product.tagline}</span>}
              </p>
              <TextReveal
                as="h1"
                text={product.title}
                trigger="mount"
                delay={0.1}
                className="mt-3 font-serif text-headline font-semibold text-balance text-accent"
              />
            </div>
            <div className="col-span-12 animate-reveal-fade [--reveal-delay:0.3s] lg:col-span-5">
              {product.excerpt && (
                <p className="max-w-xl whitespace-pre-line text-muted">{product.excerpt}</p>
              )}
              <Cta href={product.figmaUrl} className="mt-5">
                Open in Figma
              </Cta>
            </div>
          </div>
        </div>
      </Section>

      {product.embedUrl && (
        <Section tone="dark" className="pt-6 md:pt-8">
          <div className="container-page animate-reveal-fade [--reveal-delay:0.45s]">
            <FigmaEmbed
              src={product.embedUrl}
              title={`${product.title}, interactive prototype`}
              loading="eager"
            />
            <p className="mt-2 text-muted">
              Click inside the prototype to try it. On a phone, “Open in Figma” gives the full view.
            </p>
          </div>
        </Section>
      )}

      {/* Case study: optional text, then the pages as images, full width and gapless. */}
      {(product.body.length > 0 || product.caseStudy.length > 0) && (
        <Section tone="dark" aria-labelledby="case-study" className="pt-16 md:pt-24">
          <div className="container-page">
            <Reveal>
              <h2 id="case-study" className="text-label text-accent">
                Case study
              </h2>
              {product.body.length > 0 && (
                <RichText value={product.body} className="mt-8 max-w-3xl" />
              )}
            </Reveal>
            {product.caseStudy.length > 0 && (
              <>
                <p className="mt-4 text-muted md:hidden">Tap a page to open it full size.</p>
                <div className="mx-auto mt-8 max-w-[1440px]">
                  {product.caseStudy.map((media, index) => (
                    <CaseStudyPage key={index} media={media} />
                  ))}
                </div>
              </>
            )}
          </div>
        </Section>
      )}

      <Section tone="dark" className="py-14 md:py-20">
        <div className="container-page">
          <div className="border-t border-divider pt-10">
            <Cta href="/digital-design" variant="text">
              All digital products
            </Cta>
          </div>
        </div>
      </Section>
    </article>
  );
}

/** One case study image at its own ratio; links to the full-size file for zooming. */
function CaseStudyPage({ media }: { media: Media }) {
  const ratio = media.width && media.height ? `${media.width} / ${media.height}` : undefined;
  const image = (
    <div className={cn('relative', !ratio && 'aspect-[3/4]')} style={{ aspectRatio: ratio }}>
      <MediaImage media={media} sizes="(min-width: 1440px) 1440px, 100vw" original />
    </div>
  );
  return typeof media.src === 'string' ? (
    <a
      href={media.src}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${media.alt} (opens full size in a new tab)`}
      className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {image}
    </a>
  ) : (
    image
  );
}
