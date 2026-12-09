import type { Metadata } from 'next';

import { Reveal } from '@/components/animations/Reveal';
import { TextReveal } from '@/components/animations/TextReveal';
import { IndexCard } from '@/components/ui/IndexCard';
import { Section } from '@/components/ui/Section';
import { getDigitalProductsPage } from '@/lib/content/digitalProducts';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getDigitalProductsPage();
  return {
    title: page.heading,
    description: page.description,
    openGraph: { title: page.heading, description: page.description },
  };
}

/**
 * Digital Design (`/digital-design`): heading and intro from the section page
 * in Sanity, then every digital product. Each opens its prototype page.
 */
export default async function DigitalDesignPage() {
  const page = await getDigitalProductsPage();

  return (
    <>
      <Section tone="dark" className="pt-32 pb-16 md:pt-44 md:pb-24">
        <div className="container-page">
          <TextReveal
            as="h1"
            text={page.heading}
            trigger="mount"
            className="max-w-5xl font-serif text-headline-lg font-semibold text-balance text-accent"
          />
          {page.intro && (
            <p className="mt-6 max-w-2xl animate-reveal-fade text-lead whitespace-pre-line text-muted [--reveal-delay:0.3s]">
              {page.intro}
            </p>
          )}
        </div>
      </Section>

      <Section tone="light" className="section-y">
        <div className="container-page">
          <ol className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {page.products.map((product, index) => (
              <Reveal as="li" key={product.id} delay={(index % 3) * 0.08}>
                <IndexCard
                  href={product.href}
                  index={index + 1}
                  title={product.title}
                  meta={product.tagline}
                  summary={product.excerpt}
                  ctaLabel="View prototype"
                />
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>
    </>
  );
}
