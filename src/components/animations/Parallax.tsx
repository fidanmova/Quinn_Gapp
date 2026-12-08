'use client';

import { useReducedMotion, useScroll, useTransform } from 'motion/react';
import * as m from 'motion/react-m';
import { useRef, type ReactNode } from 'react';

type ParallaxProps = {
  children: ReactNode;
  /**
   * Pixels of vertical drift. Positive values move slower than the page
   * (content lags behind), negative values move faster.
   */
  distance?: number;
  /**
   * `through` — drift while the element crosses the viewport.
   * `exit` — drift from page load until the element leaves the top (for heroes).
   */
  range?: 'through' | 'exit';
  className?: string;
};

/** Subtle scroll-linked depth. Disabled under reduced motion. */
export function Parallax({ children, distance = 60, range = 'through', className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: range === 'exit' ? ['start start', 'end start'] : ['start end', 'end start'],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    range === 'exit' ? [0, distance] : [distance, -distance],
  );

  return (
    <m.div ref={ref} className={className} style={reduceMotion ? undefined : { y }}>
      {children}
    </m.div>
  );
}
