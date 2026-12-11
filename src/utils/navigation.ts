import type { NavItem } from '../types/content';

const isExternal = (href: string) => /^[a-z][a-z\d+.-]*:/i.test(href);

/** True when `href` is the current page or one of its descendants. Home matches only itself. */
export function isActivePath(pathname: string, href: string | undefined): boolean {
  if (!href || isExternal(href)) return false;
  // Home-page anchors (`/#exhibition`) are active on the matching pages (`/exhibition`, `/exhibition/…`).
  if (href.startsWith('/#')) {
    const page = `/${href.slice(2)}`;
    return pathname === page || pathname.startsWith(`${page}/`);
  }
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** An item is active when it, or anything in its submenu, is the current page. */
export function isItemActive(pathname: string, item: NavItem): boolean {
  return (
    isActivePath(pathname, item.href) ||
    item.children.some((child) => isItemActive(pathname, child))
  );
}

export { isExternal };
