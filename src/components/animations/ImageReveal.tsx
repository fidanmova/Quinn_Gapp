'use client';

import * as m from 'motion/react-m';
import type { CSSProperties, ReactNode } from 'react';

import { motion } from '@/config/design-tokens';
import { cn } from '@/utils/cn';

type ImageRevealProps = {
  children: ReactNode;
  /** Sizing/aspect classes; the frame clips its content. */
  className?: string;
  delay?: number;
  /** Inline frame styles, e.g. `aspectRatio` from the image's own proportions. */
  style?: CSSProperties;
  /**
   * `mount` — plays on load via CSS keyframes (starts at first paint, no hydration wait).
   * `inView` — plays via Motion when scrolled into view.
   */
  trigger?: 'mount' | 'inView';
};

const sweep = { duration: motion.duration.slower, ease: motion.ease.inOut };

/**
 * Mask reveal: the frame's edge sweeps upward while the image stays put and
 * settles from a slight zoom. Transforms only, so reduced motion (MotionConfig
 * for `inView`, the global CSS rule for `mount`) shows it immediately.
 */
export function ImageReveal({
  children,
  className,
  delay = 0,
  style,
  trigger = 'inView',
}: ImageRevealProps) {
  if (trigger === 'mount') {
    const timing = { '--reveal-delay': `${delay}s` } as CSSProperties;
    return (
      <div className={cn('relative overflow-hidden', className)} style={style}>
        <div
          className="absolute inset-0 animate-reveal-sweep overflow-hidden [--reveal-from:100%]"
          style={timing}
        >
          <div
            className="absolute inset-0 animate-reveal-sweep [--reveal-from:-100%]"
            style={timing}
          >
            <div className="absolute inset-0 animate-reveal-settle" style={timing}>
              {children}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <m.div
      className={cn('relative overflow-hidden', className)}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <m.div
        className="absolute inset-0 overflow-hidden"
        variants={{
          hidden: { y: '100%' },
          visible: { y: '0%', transition: { ...sweep, delay } },
        }}
      >
        <m.div
          className="absolute inset-0"
          variants={{
            hidden: { y: '-100%', scale: 1.12 },
            visible: {
              y: '0%',
              scale: 1,
              transition: {
                y: { ...sweep, delay },
                scale: { duration: 1.8, ease: motion.ease.out, delay },
              },
            },
          }}
        >
          {children}
        </m.div>
      </m.div>
    </m.div>
  );
}
