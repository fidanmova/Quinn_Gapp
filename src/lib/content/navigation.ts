import type { NavItem, NavigationTree } from '../../types/content';

/**
 * Structural shape of any level of `NAV_ITEM_FRAGMENT` — every generated level
 * of `SITE_SETTINGS_QUERY_RESULT['navigation']` is assignable to it.
 * (Pure module with relative imports so it can be unit-checked in isolation.)
 */
export type SanityNavItem = {
  _key: string;
  label: string;
  href: string | null;
  openInNewTab: boolean;
  children?: SanityNavItem[] | null;
};

/**
 * Maps the CMS navigation tree to view models. Items that can lead nowhere —
 * no URL and no visible children — are dropped rather than rendered as dead
 * labels. Order is preserved exactly as edited in the Studio.
 */
export function toNavigationTree(items: SanityNavItem[] | null | undefined): NavigationTree {
  return (items ?? []).flatMap((item): NavItem[] => {
    const children = toNavigationTree(item.children);
    const href = item.href?.trim() || undefined;
    if (!href && children.length === 0) return [];
    return [
      {
        id: item._key,
        label: item.label,
        href,
        openInNewTab: item.openInNewTab,
        children,
      },
    ];
  });
}
