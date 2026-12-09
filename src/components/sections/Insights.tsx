import { Reveal } from '@/components/animations/Reveal';
import { Cta } from '@/components/ui/Cta';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { InsightCard } from '@/components/ui/InsightCard';
import { Section } from '@/components/ui/Section';
import type { HomePage } from '@/types/content';

type InsightsProps = { insights: NonNullable<HomePage['insights']> };

/** Films (newest three): one feature card beside a short list. */
export function Insights({ insights }: InsightsProps) {
  const [feature, ...rest] = insights.items;
  if (!feature) return null;

  return (
    <Section tone="light" className="section-y">
      <div className="container-page">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            {insights.eyebrow && <Eyebrow>{insights.eyebrow}</Eyebrow>}
            <h2 className="font-serif text-headline font-semibold text-balance">
              {insights.heading}
            </h2>
          </div>
          {insights.cta && (
            <Cta href={insights.cta.href} variant="text" className="self-start md:self-auto">
              {insights.cta.label}
            </Cta>
          )}
        </Reveal>

        <div className="mt-14 grid-editorial gap-y-14 md:mt-20">
          <Reveal className="col-span-12 lg:col-span-7">
            <InsightCard insight={feature} sizes="(min-width: 1200px) 55vw, 100vw" />
          </Reveal>
          {rest.length > 0 && (
            <ul className="col-span-12 flex flex-col gap-10 lg:col-span-5 lg:col-start-8">
              {rest.map((insight, index) => (
                <Reveal
                  as="li"
                  key={insight.id}
                  delay={0.1 + index * 0.08}
                  className="border-t border-divider pt-10 first:border-t-0 first:pt-0 max-lg:first:border-t max-lg:first:pt-10"
                >
                  <InsightCard
                    insight={insight}
                    variant="compact"
                    sizes="(min-width: 1200px) 18vw, 40vw"
                  />
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Section>
  );
}
