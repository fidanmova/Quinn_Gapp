'use client';

import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from 'react';

import { ChevronIcon } from '@/components/ui/ChevronIcon';
import { motion } from '@/config/design-tokens';
import type { NavItem, NavigationTree } from '@/types/content';
import { cn } from '@/utils/cn';
import { isActivePath, isItemActive } from '@/utils/navigation';

import { hasHref, NavItemLink } from './NavItemLink';

type DesktopNavProps = {
  items: NavigationTree;
  pathname: string;
  /** Close any open dropdown (e.g. while the header is hidden). */
  suppressed: boolean;
};

/** Grace period before a hover-opened dropdown closes, so the pointer can travel into it. */
const CLOSE_DELAY = 180;

const topLevelClasses = cn(
  'relative flex items-center gap-1.5 px-2 py-2 text-label xl:px-3',
  // Accent dash that grows in from the left on hover, focus, current page or open menu.
  'after:absolute after:bottom-0 after:left-2 after:h-0.5 after:w-4 after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 after:ease-out xl:after:left-3',
  'hover:after:scale-x-100 focus-visible:after:scale-x-100 aria-[current=page]:after:scale-x-100 data-[active=true]:after:scale-x-100',
);

/**
 * Desktop primary navigation. Any item with children renders as a dropdown
 * (APG disclosure pattern): a link plus a chevron toggle, or just a toggle when
 * the item has no URL of its own. Only one dropdown is open at a time.
 */
export function DesktopNav({ items, pathname, suppressed }: DesktopNavProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  // Adjust state during render (not in an effect) when the route changes or the header hides.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpenId(null);
  }
  if (suppressed && openId !== null) setOpenId(null);

  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center gap-0.5 xl:gap-1">
        {items.map((item) =>
          item.children.length > 0 ? (
            <Dropdown
              key={item.id}
              item={item}
              pathname={pathname}
              open={openId === item.id}
              onOpenChange={(open) =>
                setOpenId((current) => (open ? item.id : current === item.id ? null : current))
              }
            />
          ) : (
            hasHref(item) && (
              <li key={item.id}>
                <NavItemLink
                  item={item}
                  active={isActivePath(pathname, item.href)}
                  className={topLevelClasses}
                />
              </li>
            )
          ),
        )}
      </ul>
    </nav>
  );
}

type DropdownProps = {
  item: NavItem;
  pathname: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function Dropdown({ item, pathname, open, onOpenChange }: DropdownProps) {
  const panelId = useId();
  const rootRef = useRef<HTMLLIElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const focusFirstOnOpen = useRef(false);
  const active = isItemActive(pathname, item);

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const panelLinks = () => [
    ...(rootRef.current?.querySelectorAll<HTMLElement>(`#${CSS.escape(panelId)} a[href]`) ?? []),
  ];

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // ArrowDown on a closed toggle opens the panel and moves focus to its first link.
  useEffect(() => {
    if (!open || !focusFirstOnOpen.current) return;
    focusFirstOnOpen.current = false;
    const frame = requestAnimationFrame(() => panelLinks()[0]?.focus());
    return () => cancelAnimationFrame(frame);
  });

  // Click/tap outside closes (covers touch, where there is no pointerleave intent).
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) onOpenChange(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, onOpenChange]);

  const onPointerEnter = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    cancelClose();
    onOpenChange(true);
  };
  const onPointerLeave = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;
    cancelClose();
    closeTimer.current = window.setTimeout(() => onOpenChange(false), CLOSE_DELAY);
  };

  const onBlur = (event: FocusEvent) => {
    if (!rootRef.current?.contains(event.relatedTarget as Node | null)) onOpenChange(false);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && open) {
      event.stopPropagation();
      onOpenChange(false);
      toggleRef.current?.focus();
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    const links = panelLinks();
    const index = links.indexOf(document.activeElement as HTMLElement);

    if (event.target === toggleRef.current) {
      event.preventDefault();
      if (open) links[event.key === 'ArrowDown' ? 0 : links.length - 1]?.focus();
      else {
        focusFirstOnOpen.current = true;
        onOpenChange(true);
      }
    } else if (index !== -1) {
      event.preventDefault();
      const next = event.key === 'ArrowDown' ? index + 1 : index - 1;
      if (next < 0) toggleRef.current?.focus();
      else links[Math.min(next, links.length - 1)]?.focus();
    }
  };

  const chevron = (
    <ChevronIcon
      className={cn('size-3.5 transition-transform duration-300 ease-out', open && 'rotate-180')}
    />
  );

  return (
    <li
      ref={rootRef}
      className="relative"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
    >
      <div className="flex items-center">
        {hasHref(item) ? (
          <>
            <NavItemLink
              item={item}
              active={isActivePath(pathname, item.href)}
              className={cn(topLevelClasses, 'pr-1 xl:pr-1')}
            />
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={`${item.label} submenu`}
              data-active={active || open}
              onClick={() => onOpenChange(!open)}
              className="-ml-0.5 flex size-8 items-center justify-center"
            >
              {chevron}
            </button>
          </>
        ) : (
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            data-active={active || open}
            onClick={() => onOpenChange(!open)}
            className={topLevelClasses}
          >
            {item.label}
            {chevron}
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id={panelId}
            key="panel"
            // `pt-3` is a hover bridge: the pointer can cross the gap without leaving the item.
            className="absolute top-full left-0 z-10 pt-3"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4, transition: { duration: motion.duration.fast } }}
            transition={{ duration: motion.duration.fast, ease: motion.ease.out }}
          >
            <div className="min-w-64 border border-divider bg-background px-6 py-4">
              <span aria-hidden="true" className="absolute top-3 left-0 h-0.5 w-12 bg-accent" />
              <SubmenuList items={item.children} pathname={pathname} />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/** Submenu items; deeper levels render as indented groups inside the same panel. */
function SubmenuList({
  items,
  pathname,
  nested = false,
}: {
  items: NavItem[];
  pathname: string;
  nested?: boolean;
}) {
  return (
    <ul className={cn(nested && 'mt-1 mb-2 ml-1 border-l border-divider pl-4')}>
      {items.map((child) => (
        <li key={child.id}>
          {hasHref(child) ? (
            <NavItemLink
              item={child}
              active={isActivePath(pathname, child.href)}
              className={cn(
                'group/sub flex items-center py-2 whitespace-nowrap text-muted transition-colors duration-300 hover:text-foreground focus-visible:text-foreground aria-[current=page]:text-foreground',
                nested ? 'text-[0.9375rem]' : 'text-base font-medium',
              )}
            >
              {/* Accent dash slides in on hover, echoing the top-level indicator. */}
              <span
                aria-hidden="true"
                className="mr-0 h-0.5 w-0 bg-accent transition-all duration-300 ease-out group-hover/sub:mr-3 group-hover/sub:w-3 group-focus-visible/sub:mr-3 group-focus-visible/sub:w-3 group-aria-[current=page]/sub:mr-3 group-aria-[current=page]/sub:w-3"
              />
              {child.label}
            </NavItemLink>
          ) : (
            <p className="pt-3 pb-1 text-label text-muted">{child.label}</p>
          )}
          {child.children.length > 0 && (
            <SubmenuList items={child.children} pathname={pathname} nested />
          )}
        </li>
      ))}
    </ul>
  );
}
