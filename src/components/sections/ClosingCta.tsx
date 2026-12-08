import { Reveal } from '@/components/animations/Reveal';
import { Cta } from '@/components/ui/Cta';
import { Section } from '@/components/ui/Section';
import type { HomePage } from '@/types/content';
import { cn } from '@/utils/cn';

type ClosingCtaProps = { panels: NonNullable<HomePage['closing']> };

/** Final invitation: one or two confident statements split by a hairline. */
export function ClosingCta({ panels }: ClosingCtaProps) {
  if (panels.length === 0) return null;

  return (
    <Section tone="light">
      <div className="container-page">
        <div className={cn('grid border-t border-divider', panels.length > 1 && 'md:grid-cols-2')}>
          {panels.map((panel, index) => (
            <Reveal
              key={panel.heading}
              delay={index * 0.1}
              className={cn(
                'flex flex-col items-center px-4 py-20 text-center md:py-28 lg:py-36',
                index > 0 && 'border-t border-divider md:border-t-0 md:border-l',
              )}
            >
              <h2 className="font-serif text-headline-lg font-semibold">{panel.heading}</h2>
              {panel.text && <p className="mt-5 text-lead text-muted">{panel.text}</p>}
              <Cta href={panel.cta.href} className="mt-10">
                {panel.cta.label}
              </Cta>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
