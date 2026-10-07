import type { Transition, Variants } from 'motion/react';

import { motion } from '@/config/design-tokens';

/**
 * Shared Motion variants. Every variant uses `hidden` / `visible` keys so they
 * compose with `stagger` on a parent. Reduced motion is handled globally by
 * `<MotionConfig reducedMotion="user">` (transform animations are skipped,
 * opacity is kept).
 */

export const transition = {
  base: { duration: motion.duration.base, ease: motion.ease.out },
  slow: { duration: motion.duration.slow, ease: motion.ease.out },
} satisfies Record<string, Transition>;

export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transition.slow },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: motion.distance },
  visible: { opacity: 1, y: 0, transition: transition.slow },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -motion.distance },
  visible: { opacity: 1, y: 0, transition: transition.slow },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: transition.base },
};

export const stagger = (staggerChildren: number = motion.stagger, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/** Adds a start delay (s) to a variant set's `visible` transition. */
export const withDelay = (base: Variants, delay: number): Variants => {
  const visible = base.visible;
  if (!delay || !visible || typeof visible === 'function') return base;
  return { ...base, visible: { ...visible, transition: { ...visible.transition, delay } } };
};

export const variants = { fade, fadeUp, fadeDown, scaleIn } as const;
export type VariantName = keyof typeof variants;
