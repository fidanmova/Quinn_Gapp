import { CountUp } from '@/components/animations/CountUp';
import { Reveal } from '@/components/animations/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Section } from '@/components/ui/Section';
import type { HomePage } from '@/types/content';

type StatisticsProps = { statistics: NonNullable<HomePage['statistics']> };

/** Large serif numerals on ruled columns; numbers count up on entry. */
export function Statistics({ statistics }: StatisticsProps) {
  return (
    <Section tone="stone" className="section-y">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          {statistics.eyebrow && <Eyebrow>{statistics.eyebrow}</Eyebrow>}
          <h2 className="font-serif text-headline font-semibold text-balance">
            {statistics.heading}
          </h2>
        </Reveal>
        <dl className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
          {statistics.items.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.08}
              className="relative flex flex-col border-t border-foreground pt-8"
            >
              <span aria-hidden="true" className="absolute -top-px left-0 h-0.5 w-12 bg-accent" />
              <dt className="order-2 mt-6 max-w-[16rem] text-label text-muted">{stat.label}</dt>
              <dd className="order-1 font-serif text-stat">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
