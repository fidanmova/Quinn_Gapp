import Link from 'next/link';
import type { MouseEventHandler, ReactNode } from 'react';

import type { NavItem } from '@/types/content';
import { isExternal } from '@/utils/navigation';

type NavItemLinkProps = {
  item: NavItem & { href: string };
  active: boolean;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  children?: ReactNode;
};

/**
 * Renders a navigation item's link: `next/link` for site paths, a plain anchor
 * for external URLs; honours "open in new tab" and marks the current page.
 */
export function NavItemLink({ item, active, className, onClick, children }: NavItemLinkProps) {
  const content = (
    <>
      {children ?? item.label}
      {item.openInNewTab && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  );
  const shared = {
    className,
    onClick,
    'aria-current': active ? ('page' as const) : undefined,
    ...(item.openInNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
  };

  return isExternal(item.href) ? (
    <a href={item.href} {...shared}>
      {content}
    </a>
  ) : (
    <Link href={item.href} {...shared}>
      {content}
    </Link>
  );
}

export const hasHref = (item: NavItem): item is NavItem & { href: string } => Boolean(item.href);
