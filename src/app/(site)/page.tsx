import { ClosingCta } from '@/components/sections/ClosingCta';
import { Exhibitions } from '@/components/sections/Exhibitions';
import { Hero } from '@/components/sections/Hero';
import { Insights } from '@/components/sections/Insights';
import { Photography } from '@/components/sections/Photography';
import { Publications } from '@/components/sections/Publications';
import { Services } from '@/components/sections/Services';
import { Statement } from '@/components/sections/Statement';
import { Section } from '@/components/ui/Section';
import { getHomePage } from '@/lib/content/home';

/**
 * Homepage. Tone sequence: light → accent → dark → light → dark → light,
 * so each section reads as its own chapter. Sections without content are skipped.
 */
export default async function HomePage() {
  const page = await getHomePage();
  const hasPhotography = Boolean(page.photography?.length);

  return (
    <>
      <Hero hero={page.hero} />
      {page.statement && <Statement statement={page.statement} />}
      {page.exhibitions && <Exhibitions exhibitions={page.exhibitions} />}
      {page.services && <Services services={page.services} />}
      {(page.publications || hasPhotography) && (
        <Section tone="dark" className="space-y-28 section-y md:space-y-40">
          {page.publications && <Publications publications={page.publications} />}
          {page.photography && hasPhotography && <Photography photographs={page.photography} />}
        </Section>
      )}
      {page.insights && <Insights insights={page.insights} />}
      {page.closing && <ClosingCta panels={page.closing} />}
    </>
  );
}
