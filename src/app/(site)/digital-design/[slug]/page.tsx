import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Reveal } from '@/components/animations/Reveal';
import { TextReveal } from '@/components/animations/TextReveal';
import { Cta } from '@/components/ui/Cta';
import { FigmaEmbed } from '@/components/ui/FigmaEmbed';
import { RichText } from '@/components/ui/RichText';
import { Section } from '@/components/ui/Section';
import { getDigitalProduct, getDigitalProductSlugs } from '@/lib/content/digitalProducts';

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
              <Cta href={product.figmaUrl} variant="solid" className="mt-5">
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
            <p className="mt-4 text-muted">
              Click inside the prototype to try it. On a phone, “Open in Figma” gives the full view.
            </p>
          </div>
        </Section>
      )}

      {/* Longer project text, when there is any: lime band under the prototype. */}
      {product.body.length > 0 && (
        <Section tone="accent" className="section-y">
          <div className="container-page">
            <Reveal className="max-w-3xl">
              <RichText value={product.body} />
            </Reveal>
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
