import { Reveal } from '@/components/animations/Reveal';
import { TextReveal } from '@/components/animations/TextReveal';
import { Cta } from '@/components/ui/Cta';
import { Section } from '@/components/ui/Section';
import type { HomePage } from '@/types/content';

type StatementProps = { statement: NonNullable<HomePage['statement']> };

/** Accent band carrying the studio's one-sentence positioning. */
export function Statement({ statement }: StatementProps) {
  return (
    <Section tone="accent" className="section-y">
      <div className="container-page flex flex-col items-center text-center">
        <TextReveal
          as="h2"
          text={statement.text}
          stagger={0.025}
          className="max-w-5xl font-serif text-headline-lg font-semibold text-balance"
        />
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
