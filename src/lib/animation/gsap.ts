'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { motion } from '@/config/design-tokens';

/**
 * GSAP entry point — import gsap from here, never from 'gsap' directly,
 * so plugins are registered once and design-system defaults apply.
 *
 * Use GSAP only for what Motion can't do well: scroll-scrubbed timelines,
 * pinning, complex sequencing, SVG/text effects. Always animate inside
 * `useGSAP()` (auto cleanup) and gate motion with `gsap.matchMedia()`:
 *
 * @example
 * useGSAP(() => {
 *   const mm = gsap.matchMedia();
 *   mm.add(MOTION_QUERIES, ({ conditions }) => {
 *     if (conditions?.reduceMotion) return;
 *     gsap.from('.item', { y: 40, opacity: 0, scrollTrigger: { trigger: '.item', scrub: true } });
 *   });
 * }, { scope: containerRef });
 */

if (typeof window !== 'undefined') {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
  gsap.defaults({
    duration: motion.duration.slow,
    // GSAP equivalent of `motion.ease.out` (ease-out-expo).
    ease: 'expo.out',
  });
}

export const MOTION_QUERIES = {
  reduceMotion: '(prefers-reduced-motion: reduce)',
  okMotion: '(prefers-reduced-motion: no-preference)',
} as const;

export { gsap, ScrollTrigger, useGSAP };
