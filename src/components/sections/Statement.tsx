import { Reveal } from '@/components/animations/Reveal';
import { TextReveal } from '@/components/animations/TextReveal';
import { Cta } from '@/components/ui/Cta';
import { Section } from '@/components/ui/Section';
import type { HomePage } from '@/types/content';

type StatementProps = { statement: NonNullable<HomePage['statement']> };

/**
 * Lime band with the artist's positioning. Heading and text come from the Bio
 * page in Sanity, the button from the Selected work page.
 */
export function Statement({ statement }: StatementProps) {
  return (
    <Section tone="accent" className="section-y">
      <div className="container-page flex flex-col items-center text-center">
        <TextReveal
          as="h2"
          text={statement.heading}
          stagger={0.025}
          className="max-w-5xl font-serif text-headline-lg font-semibold text-balance"
        />
        {statement.text && (
          <Reveal delay={0.2} className="mt-4 md:mt-6">
            <p className="max-w-5xl font-serif text-headline-lg font-semibold text-balance whitespace-pre-line">
              {statement.text}
            </p>
          </Reveal>
        )}
        {statement.cta && (
          <Reveal delay={0.3} className="mt-10 md:mt-12">
            <Cta href={statement.cta.href} variant="outline-ink">
              {statement.cta.label}
            </Cta>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
