'use client';

import { useMotionValueEvent, useScroll } from 'motion/react';
import * as m from 'motion/react-m';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

import { Cta } from '@/components/ui/Cta';
import { Logo } from '@/components/ui/Logo';
import { motion } from '@/config/design-tokens';
import type { Link as CtaLink, NavigationTree } from '@/types/content';
import { cn } from '@/utils/cn';

import { DesktopNav } from './DesktopNav';
import { MobileMenu } from './MobileMenu';

type HeaderProps = {
  siteName: string;
  /** CMS-managed tree (Site settings → Navigation); dropdowns follow its children. */
  navigation: NavigationTree;
  primaryCta?: CtaLink;
};

type Tone = 'light' | 'dark';

/** Must match the header's height classes (h-16 / md:h-24). */
const HEADER_HEIGHT = { base: 64, md: 96 };
const HIDE_AFTER = 240;

/**
 * Fixed site header.
 * - Takes the tone of the section beneath it (`data-header-tone`), so it
 *   inverts over dark sections.
 * - Hides while scrolling down, returns on scroll up; never hides while the
 *   menu is open or focus is inside it.
 */
export function Header({ siteName, navigation, primaryCta }: HeaderProps) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const [tone, setTone] = useState<Tone>('light');
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const updateTone = useCallback(() => {
    const probe =
      (window.matchMedia('(min-width: 900px)').matches ? HEADER_HEIGHT.md : HEADER_HEIGHT.base) / 2;
    const sections = document.querySelectorAll<HTMLElement>('[data-header-tone]');
    for (const section of sections) {
      const { top, bottom } = section.getBoundingClientRect();
      if (top <= probe && bottom > probe) {
        setTone(section.dataset.headerTone === 'dark' ? 'dark' : 'light');
        return;
      }
    }
    setTone('light');
  }, []);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    const focusInside = headerRef.current?.contains(document.activeElement) ?? false;
    setScrolled(latest > 8);
    setHidden(latest > HIDE_AFTER && latest > previous && !focusInside);
    updateTone();
  });

  // Measure after paint: on mount, after navigation, and on resize.
  useEffect(() => {
    const frame = requestAnimationFrame(updateTone);
    window.addEventListener('resize', updateTone);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', updateTone);
    };
  }, [pathname, updateTone]);

  // Close the menu when the route changes (e.g. browser back), adjusting state during render.
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setMenuOpen(false);
  }

  const effectiveTone: Tone = menuOpen ? 'dark' : tone;

  return (
    <m.header
      ref={headerRef}
      className={cn(
        effectiveTone,
        'fixed inset-x-0 top-0 z-50 text-foreground transition-colors duration-500 ease-standard',
        scrolled && !menuOpen ? 'bg-background' : 'bg-transparent',
      )}
      animate={{ y: hidden && !menuOpen ? '-100%' : '0%' }}
      transition={{ duration: motion.duration.base, ease: motion.ease.out }}
      onFocus={() => setHidden(false)}
    >
      <a
        href="#main"
        className="sr-only bg-accent px-4 py-2 text-label text-ink focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10"
      >
        Skip to content
      </a>
      <div className="relative z-10 container-page flex h-16 items-center justify-between md:h-24">
        <Link href="/" aria-label={`${siteName} — home`} className="-m-2 p-2">
          <Logo name={siteName} />
        </Link>

        <div className="flex items-center">
          <DesktopNav items={navigation} pathname={pathname} suppressed={hidden} />
          {primaryCta && (
            <div className="ml-4 hidden lg:block xl:ml-6">
              <Cta href={primaryCta.href} arrow={false}>
                {primaryCta.label}
              </Cta>
            </div>
          )}
        </div>

        <button
          type="button"
          className="relative -mr-2 flex size-11 items-center justify-center lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span
            aria-hidden="true"
            className={cn(
              'absolute h-0.5 w-6 bg-current transition-transform duration-300 ease-out',
              menuOpen ? 'rotate-45' : '-translate-y-1',
            )}
          />
          <span
            aria-hidden="true"
            className={cn(
              'absolute h-0.5 w-6 bg-current transition-transform duration-300 ease-out',
              menuOpen ? '-rotate-45' : 'translate-y-1',
            )}
          />
        </button>
      </div>

      <MobileMenu
        id="mobile-menu"
        open={menuOpen}
        onClose={closeMenu}
        navigation={navigation}
        primaryCta={primaryCta}
        pathname={pathname}
        containerRef={headerRef}
      />
    </m.header>
  );
}
