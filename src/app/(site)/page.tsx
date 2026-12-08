import { ClosingCta } from '@/components/sections/ClosingCta';
import { Clients } from '@/components/sections/Clients';
import { Exhibitions } from '@/components/sections/Exhibitions';
import { Hero } from '@/components/sections/Hero';
import { Insights } from '@/components/sections/Insights';
import { Services } from '@/components/sections/Services';
import { Statement } from '@/components/sections/Statement';
import { Statistics } from '@/components/sections/Statistics';
import { Testimonials } from '@/components/sections/Testimonials';
import { Section } from '@/components/ui/Section';
import { getHomePage } from '@/lib/content/home';

/**
 * Homepage. Tone sequence: light → accent → dark → light → dark → stone → light,
 * so each section reads as its own chapter. Sections without content are skipped.
 */
export default async function HomePage() {
  const page = await getHomePage();
  const hasTestimonials = Boolean(page.testimonials?.length);

  return (
    <>
      <Hero hero={page.hero} />
      {page.statement && <Statement statement={page.statement} />}
      {page.exhibitions && <Exhibitions exhibitions={page.exhibitions} />}
      {page.services && <Services services={page.services} />}
      {(page.clients || hasTestimonials) && (
        <Section tone="dark" className="space-y-28 section-y md:space-y-40">
          {page.clients && <Clients clients={page.clients} />}
          {page.testimonials && hasTestimonials && (
            <Testimonials testimonials={page.testimonials} />
          )}
        </Section>
      )}
      {page.statistics && <Statistics statistics={page.statistics} />}
      {page.insights && <Insights insights={page.insights} />}
      {page.closing && <ClosingCta panels={page.closing} />}
    </>
  );
}
