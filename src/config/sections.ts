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
  { key: 'home', title: 'Home', href: '/' },
  { key: 'publications', title: 'Publications', href: '/publications' },
  // Exhibitions live on the home page; the menu scrolls to that section. Detail pages: /exhibition/<slug>.
  { key: 'exhibition', title: 'Exhibition', href: '/#exhibition' },
  { key: 'docu', title: 'Docu', href: '/docu' },
  { key: 'close-up', title: 'Close up', href: '/close-up' },
  { key: 'media', title: 'Media', href: '/media' },
  { key: 'contact', title: 'Contact', href: '/contact' },
] as const;

export type SectionKey = (typeof SITE_SECTIONS)[number]['key'];

/** Fixed document ID of a section's landing page (`sectionPage`). Home uses `homePage`. */
export const sectionPageId = (key: Exclude<SectionKey, 'home'>) => `page-${key}`;
