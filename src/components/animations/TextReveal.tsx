'use client';

import type { Variants } from 'motion/react';
import * as m from 'motion/react-m';
import { Fragment, type CSSProperties, type ReactNode } from 'react';

import { motion } from '@/config/design-tokens';

type TextRevealProps = {
  /** `\n` forces a line break; words still wrap naturally within a line. */
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  /** Seconds before the first word. */
  delay?: number;
  /** Seconds between words. */
  stagger?: number;
  /**
   * `mount` — plays on load via CSS keyframes, so above-the-fold text animates
   * from first paint without waiting for hydration (and is visible without JS).
   * `inView` — plays via Motion when scrolled into view.
   */
  trigger?: 'mount' | 'inView';
};

const word: Variants = {
  // Beyond 100% because the mask is padded for ascenders/descenders.
  hidden: { y: '140%' },
  visible: { y: '0%', transition: { duration: motion.duration.slower, ease: motion.ease.out } },
};

/**
 * Word-by-word mask reveal: each word rises out of its own clipped line box.
 * Text stays real, selectable and readable by assistive tech. Under reduced
 * motion the text simply appears.
 */
export function TextReveal({
  text,
  as = 'p',
  className,
  delay = 0,
  stagger = 0.06,
  trigger = 'inView',
}: TextRevealProps) {
  let wordIndex = 0;
  const renderWords = (renderWord: (w: string, index: number) => ReactNode) =>
    text.split('\n').map((line, lineIndex) => (
      <span key={lineIndex} className="block">
        {line.split(' ').map((w, i) => (
          <Fragment key={i}>
            {/* Vertical padding keeps ascenders/descenders inside the mask at tight leading. */}
            <span className="-my-[0.12em] inline-block overflow-hidden py-[0.12em] align-top">
              {renderWord(w, wordIndex++)}
            </span>{' '}
          </Fragment>
        ))}
      </span>
    ));

  if (trigger === 'mount') {
    const Tag = as;
    return (
      <Tag className={className}>
        {renderWords((w, index) => (
          <span
            className="inline-block animate-reveal-rise"
            style={{ '--reveal-delay': `${delay + index * stagger}s` } as CSSProperties}
          >
            {w}
          </span>
        ))}
      </Tag>
    );
  }

  const Component = m[as];
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };

  return (
    <Component
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      {renderWords((w) => (
        <m.span className="inline-block will-change-transform" variants={word}>
          {w}
        </m.span>
      ))}
    </Component>
  );
}
