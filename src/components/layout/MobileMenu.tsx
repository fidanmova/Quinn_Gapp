'use client';

import { AnimatePresence, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { useEffect, useRef, useState, type RefObject } from 'react';

import { ChevronIcon } from '@/components/ui/ChevronIcon';
import { Cta } from '@/components/ui/Cta';
import { motion } from '@/config/design-tokens';
import type { Link as CtaLink, NavItem, NavigationTree } from '@/types/content';
import { cn } from '@/utils/cn';
import { isActivePath, isItemActive } from '@/utils/navigation';

import { hasHref, NavItemLink } from './NavItemLink';

type MobileMenuProps = {
  id: string;
  open: boolean;
  onClose: () => void;
  navigation: NavigationTree;
  primaryCta?: CtaLink;
  pathname: string;
  /** Element that contains both the toggle and the menu — focus is kept inside it. */
  containerRef: RefObject<HTMLElement | null>;
};

const FOCUSABLE = 'a[href], button:not([disabled])';

/**
 * Full-screen mobile navigation. Rules draw in, then items rise in sequence.
 * Items with children expand in place on tap (never hover). While open: page
 * scroll is locked, the rest of the page is inert, focus cycles inside, and
 * Escape collapses the innermost open group — or closes the menu.
 */
export function MobileMenu({
  id,
  open,
  onClose,
  navigation,
  primaryCta,
  pathname,
  containerRef,
}: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string[]>([]);
  const expandedRef = useRef(expanded);
  useEffect(() => {
    expandedRef.current = expanded;
  }, [expanded]);

  // Start collapsed every time the menu opens (adjusted during render, not in an effect).
  if (!open && expanded.length > 0) setExpanded([]);

  const toggle = (itemId: string) =>
    setExpanded((current) =>
      current.includes(itemId) ? current.filter((x) => x !== itemId) : [...current, itemId],
    );

  useEffect(() => {
    if (!open) return;
    const container = containerRef.current;
    const page = [document.getElementById('main'), document.querySelector('footer')];
    page.forEach((el) => el?.setAttribute('inert', ''));
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    const desktop = window.matchMedia('(min-width: 1200px)');
    const closeOnDesktop = (event: MediaQueryListEvent) => event.matches && onClose();
    desktop.addEventListener('change', closeOnDesktop);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        // Collapse the innermost expanded group around the focus, if any…
        let group = (document.activeElement as HTMLElement | null)?.closest<HTMLElement>(
          '[data-nav-id]',
        );
        while (group) {
          const groupId = group.dataset.navId;
          if (groupId && expandedRef.current.includes(groupId)) {
            setExpanded((current) => current.filter((x) => x !== groupId));
            group.querySelector<HTMLButtonElement>(`[data-nav-toggle="${groupId}"]`)?.focus();
            return;
          }
          group = group.parentElement?.closest<HTMLElement>('[data-nav-id]') ?? null;
        }
        // …otherwise close the whole menu and return focus to its toggle.
        onClose();
        container?.querySelector<HTMLButtonElement>('[aria-controls="mobile-menu"]')?.focus();
        return;
      }
      if (event.key !== 'Tab' || !container) return;
      const focusables = [...container.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null,
      );
      const first = focusables[0];
      const last = focusables.at(-1);
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      page.forEach((el) => el?.removeAttribute('inert'));
      document.body.style.overflow = overflow;
      desktop.removeEventListener('change', closeOnDesktop);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, containerRef]);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id={id}
          key="mobile-menu"
          className="dark fixed inset-0 h-dvh overflow-y-auto overscroll-contain bg-background/95 text-foreground backdrop-blur-md lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: motion.duration.fast } }}
          transition={{ duration: motion.duration.fast }}
        >
          <nav aria-label="Mobile" className="container-page flex min-h-full flex-col pt-24 pb-10">
            <ul>
              {navigation.map((item, index) => (
                <li key={item.id} data-nav-id={item.id} className="relative">
                  <m.span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px origin-left bg-divider"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.6, ease: motion.ease.out, delay: 0.04 * index }}
                  />
                  <m.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      ease: motion.ease.out,
                      delay: 0.12 + 0.04 * index,
                    }}
                  >
                    <MobileNavItem
                      item={item}
                      level={1}
                      pathname={pathname}
                      expanded={expanded}
                      onToggle={toggle}
                      onNavigate={onClose}
                    />
                  </m.div>
                </li>
              ))}
            </ul>
            {primaryCta && (
              <m.div
                className="mt-auto pt-10"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: motion.ease.out, delay: 0.4 }}
              >
                <Cta href={primaryCta.href} onClick={onClose} className="w-full justify-between">
                  {primaryCta.label}
                </Cta>
              </m.div>
            )}
          </nav>
        </m.div>
      )}
    </AnimatePresence>
  );
}

type MobileNavItemProps = {
  item: NavItem;
  level: number;
  pathname: string;
  expanded: string[];
  onToggle: (id: string) => void;
  onNavigate: () => void;
};

const rowClasses = {
  1: 'py-5 font-sans text-2xl font-semibold tracking-[0.03em] uppercase',
  2: 'py-3.5 text-lg font-medium',
  3: 'py-3 text-base',
} as const;

/** One row; recurses into an expandable submenu when the item has children. */
function MobileNavItem({
  item,
  level,
  pathname,
  expanded,
  onToggle,
  onNavigate,
}: MobileNavItemProps) {
  const reduceMotion = useReducedMotion();
  const isOpen = expanded.includes(item.id);
  const hasChildren = item.children.length > 0;
  const submenuId = `mobile-submenu-${item.id}`;
  const rowClass = cn(
    'flex min-h-12 flex-1 items-center text-left aria-[current=page]:text-accent',
    rowClasses[Math.min(level, 3) as 1 | 2 | 3],
    level > 1 && 'text-muted aria-[current=page]:text-foreground',
  );

  const toggleProps = {
    type: 'button' as const,
    'aria-expanded': isOpen,
    'aria-controls': submenuId,
    'data-nav-toggle': item.id,
    onClick: () => onToggle(item.id),
  };
  const chevron = (
    <ChevronIcon
      className={cn(
        'shrink-0 transition-transform duration-300 ease-out',
        level === 1 ? 'size-5' : 'size-4',
        isOpen && 'rotate-180',
      )}
    />
  );

  return (
    <>
      <div className="flex items-center">
        {hasHref(item) ? (
          <>
            <NavItemLink
              item={item}
              active={isActivePath(pathname, item.href)}
              onClick={onNavigate}
              className={rowClass}
            />
            {hasChildren && (
              <button
                {...toggleProps}
                aria-label={`${item.label} submenu`}
                className="-mr-3 flex size-12 items-center justify-center"
              >
                {chevron}
              </button>
            )}
          </>
        ) : (
          <button
            {...toggleProps}
            data-active={isItemActive(pathname, item)}
            className={cn(rowClass, 'justify-between data-[active=true]:text-accent')}
          >
            {item.label}
            {chevron}
          </button>
        )}
      </div>

      <AnimatePresence initial={false}>
        {hasChildren && isOpen && (
          <m.div
            id={submenuId}
            key="submenu"
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              // Height isn't a transform, so honour reduced motion explicitly.
              duration: reduceMotion ? 0 : motion.duration.base,
              ease: motion.ease.out,
            }}
          >
            <ul className={cn('mb-4 border-l border-divider pl-5', level > 1 && 'mb-2')}>
              {item.children.map((child) => (
                <li key={child.id} data-nav-id={child.id}>
                  <MobileNavItem
                    item={child}
                    level={level + 1}
                    pathname={pathname}
                    expanded={expanded}
                    onToggle={onToggle}
                    onNavigate={onNavigate}
                  />
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
