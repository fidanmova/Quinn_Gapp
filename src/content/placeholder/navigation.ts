/**
 * Initial main navigation, derived from the site sections. Used as the
 * placeholder before Sanity has a published Site settings document, as the
 * Studio initial value, and by `npm run seed`. After seeding, Sanity is the
 * source of truth — edit the menu in Studio → Site settings → Navigation.
 *
 * Kept free of image imports: the Sanity schema and CLI scripts import this file.
 */
import { SITE_SECTIONS } from '../../config/sections';

export const initialNavigation = SITE_SECTIONS.filter((section) => section.inMenu).map(
  ({ key, title, href }) => ({
    key,
    label: title,
    href,
  }),
);

/** `initialNavigation` in the shape stored in Sanity (`navItem[]`). */
export const initialNavigationDocuments = () =>
  initialNavigation.map(({ key, label, href }) => ({
    _type: 'navItem' as const,
    _key: key,
    label,
    href,
    enabled: true,
    openInNewTab: false,
    children: [],
  }));
