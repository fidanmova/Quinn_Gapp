/**
 * The site's top-level sections — one list that drives:
 * - the initial main navigation (seeded into Sanity, and the placeholder fallback),
 * - the Studio folder structure (`src/sanity/structure.ts`),
 * - the section page documents created by `npm run seed`.
 *
 * Changing the live menu happens in Sanity (Site settings → Navigation);
 * this list only defines which sections exist.
 */
export const SITE_SECTIONS = [
  // Home has a Studio folder but no menu item (the logo links home).
  { key: 'home', title: 'Home', href: '/', inMenu: false },
  // Holds the home page's "Selected work" button (label + link); no menu item.
  { key: 'selected-work', title: 'Selected work', href: '/#exhibition', inMenu: false },
  // Exhibitions live on the home page; the menu scrolls there. Detail pages: /exhibition/<slug>.
  { key: 'exhibition', title: 'Art & Exhibitions', href: '/#exhibition', inMenu: true },
  { key: 'digital-design', title: 'Digital Design', href: '/digital-design', inMenu: true },
  { key: 'publications', title: 'Publications', href: '/publications', inMenu: true },
  { key: 'films', title: 'Films', href: '/films', inMenu: true },
  { key: 'bio', title: 'Bio', href: '/bio', inMenu: true },
  { key: 'contact', title: 'Contact', href: '/contact', inMenu: true },
] as const;

export type SectionKey = (typeof SITE_SECTIONS)[number]['key'];

/** Fixed document ID of a section's landing page (`sectionPage`). Home uses `homePage`. */
export const sectionPageId = (key: Exclude<SectionKey, 'home'>) => `page-${key}`;
