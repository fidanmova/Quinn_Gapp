/**
 * The site's top-level sections — one list that drives:
 * - the initial main navigation (seeded into Sanity, and the placeholder fallback),
 * - the Studio folder structure (`src/sanity/structure.ts`),
 * - the section page documents created by `npm run seed`.
 *
 * Changing the live menu happens in Sanity (Site settings → Navigation);
 * this list only defines which sections exist.
 */
/** Home page Photography section anchor; the "Film & Photography" menu item scrolls there. */
export const PHOTOGRAPHY_ANCHOR = 'photography';

/** Home page Publications section anchor; the "Publications" menu item scrolls there. */
/** Exhibitions shown on the home page; the rest are on /exhibition ("See all exhibitions"). */
export const HOME_EXHIBITION_COUNT = 3;

/** Page listing every exhibition and collaboration. */
export const EXHIBITIONS_PAGE_HREF = '/exhibition';

/** Footer Contact block (`#contact`). */
export const CONTACT_ANCHOR = 'contact';
export const PUBLICATIONS_ANCHOR = 'publications';

export const SITE_SECTIONS = [
  { key: 'home', title: 'Home', href: '/', inMenu: true },
  // Holds the home page's "Selected work" button (label + link); no menu item.
  { key: 'selected-work', title: 'Selected work', href: '/#exhibition', inMenu: false },
  // Exhibitions live on the home page; the menu scrolls there. Detail pages: /exhibition/<slug>.
  { key: 'exhibition', title: 'Art & Exhibitions', href: '/#exhibition', inMenu: true },
  { key: 'digital-design', title: 'Digital Design', href: '/digital-design', inMenu: true },
  // The menu scrolls to the home page Publications section.
  { key: 'publications', title: 'Publications', href: `/#${PUBLICATIONS_ANCHOR}`, inMenu: true },
  // The menu scrolls to the home page Photography section (Films follows it).
  { key: 'films', title: 'Film & Photography', href: `/#${PHOTOGRAPHY_ANCHOR}`, inMenu: true },
  { key: 'bio', title: 'Bio', href: '/bio', inMenu: true },
  // No page: the menu scrolls to the Contact block in the footer (on every page).
  { key: 'contact', title: 'Contact', href: `#${CONTACT_ANCHOR}`, inMenu: true },
] as const;

export type SectionKey = (typeof SITE_SECTIONS)[number]['key'];

/** Fixed document ID of a section's landing page (`sectionPage`). Home uses `homePage`. */
export const sectionPageId = (key: Exclude<SectionKey, 'home'>) => `page-${key}`;
