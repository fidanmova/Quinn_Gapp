'use client';

import * as m from 'motion/react-m';
import { createContext, useContext, type ReactNode } from 'react';

import { motion } from '@/config/design-tokens';
import { stagger, variants, withDelay, type VariantName } from '@/lib/animation/variants';

/** True inside a staggering `Reveal`, so children inherit its animation state. */
const RevealGroupContext = createContext(false);

type RevealProps = {
  children: ReactNode;
  /** Entrance variant. Ignored when `staggerChildren` is set. */
  variant?: VariantName;
  /** Animate nested `Reveal` children one after another (optionally with a custom interval in seconds). */
  staggerChildren?: boolean | number;
  /** Delay in seconds before the animation starts. */
  delay?: number;
  /** Re-run each time the element enters the viewport. */
  repeat?: boolean;
  /** Fraction of the element that must be visible before animating. */
  amount?: number;
  as?: 'div' | 'section' | 'article' | 'header' | 'footer' | 'li' | 'ul' | 'span';
  className?: string;
};

/**
 * Scroll-triggered entrance animation (Motion).
 * Children may be Server Components; only this wrapper runs on the client.
 *
 * @example
 * <Reveal staggerChildren>
 *   <Reveal>First</Reveal>
 *   <Reveal variant="scaleIn">Second</Reveal>
 * </Reveal>
 */
export function Reveal({
  children,
  variant = 'fadeUp',
  staggerChildren,
  delay = 0,
  repeat = false,
  amount = 0.2,
  as = 'div',
  className,
}: RevealProps) {
  const inGroup = useContext(RevealGroupContext);
  const Component = m[as];
  const isGroup = staggerChildren !== undefined && staggerChildren !== false;

  const resolvedVariants = isGroup
    ? stagger(typeof staggerChildren === 'number' ? staggerChildren : motion.stagger, delay)
    : withDelay(variants[variant], delay);

  // Children of a group are driven by the parent's `hidden` → `visible` propagation.
  const trigger = inGroup
    ? {}
    : { initial: 'hidden', whileInView: 'visible', viewport: { once: !repeat, amount } };

  return (
    <Component className={className} variants={resolvedVariants} {...trigger}>
      {isGroup ? (
        <RevealGroupContext.Provider value>{children}</RevealGroupContext.Provider>
      ) : (
        children
      )}
    </Component>
  );
}
