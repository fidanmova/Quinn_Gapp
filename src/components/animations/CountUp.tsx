'use client';

import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

import { motion } from '@/config/design-tokens';

const formatter = new Intl.NumberFormat('en-US');

type CountUpProps = {
  value: number;
  suffix?: string;
  className?: string;
};

/**
 * Counts from zero when the number scrolls into view. The final value is
 * server-rendered (and announced to assistive tech), so it is correct without
 * JavaScript and under reduced motion.
 */
export function CountUp({ value, suffix, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const final = formatter.format(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion) return;
    if (!inView) {
      el.textContent = '0';
      return;
    }
    const controls = animate(0, value, {
      duration: 1.6,
      ease: motion.ease.out,
      onUpdate: (latest) => {
        el.textContent = formatter.format(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [inView, reduceMotion, value]);

  return (
    <span className={className}>
      <span className="sr-only">
        {final}
        {suffix}
      </span>
      <span aria-hidden="true" className="tabular-nums">
        <span ref={ref}>{final}</span>
        {suffix}
      </span>
    </span>
  );
}
