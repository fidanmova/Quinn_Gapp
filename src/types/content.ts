import type { StaticImageData } from 'next/image';

/**
 * View models consumed by UI components. Sanity results (and the placeholder
 * content used before the CMS is populated) are mapped to these shapes in
 * `src/lib/content`, so components never depend on CMS query shapes.
 */

export type Media = {
  /** Local static import or an absolute Sanity CDN URL. */
  src: string | StaticImageData;
  alt: string;
  /** Low-quality placeholder (Sanity LQIP); static imports generate their own. */
  blurDataURL?: string;
  /** CSS `object-position`, derived from the Sanity hotspot. */
  objectPosition?: string;
  /** Intrinsic size after any editor crop, for natural-ratio frames. Static imports carry their own. */
  width?: number;
  height?: number;
};

export type Link = {
  label: string;
  href: string;
};

/**
 * One entry in a navigation tree. With `children` it renders as a dropdown;
 * without, as a plain link. Hidden items never reach the UI.
 */
export type NavItem = {
  /** Stable Sanity `_key`, used as React key and for menu state. */
  id: string;
  label: string;
  /** Optional on items with children (the label then only toggles the submenu). */
  href?: string;
  openInNewTab: boolean;
  children: NavItem[];
};

/** Ordered top-level items; order is the order editors set in the Studio. */
export type NavigationTree = NavItem[];

export type SocialPlatform = 'instagram' | 'vimeo' | 'linkedin' | 'x' | 'facebook';

export type SocialLink = {
  platform: SocialPlatform;
  url: string;
};

/** A footer contact line, split so emails, phone numbers and links in it are clickable. */
export type ContactLine = { id: string; parts: { text: string; href?: string }[] };

/** All exhibitions page (`/exhibition`). */
export type ExhibitionsPage = { heading: string; intro?: string; exhibitions: Exhibition[] };

/** Derived from the exhibition dates relative to today. */
export type ExhibitionStatus = 'current' | 'upcoming' | 'past';

export type Exhibition = {
  id: string;
  title: string;
  slug: string;
  /** `/exhibition/<slug>` */
  href: string;
  venue?: string;
  city?: string;
  /** ISO dates (YYYY-MM-DD). */
  startDate: string;
  endDate?: string;
  status: ExhibitionStatus;
  excerpt?: string;
  image: Media;
};

/** Inline image inside rich text, already resolved to the site's image model. */
export type RichTextImage = { _type: 'richTextImage'; _key: string; media: Media };

/**
 * Rich text (Portable Text): text blocks as stored in Sanity, plus resolved
 * inline images. Rendered by `RichText`.
 */
export type RichTextContent = ({ _type: string; _key: string } | RichTextImage)[];

/** One item in an exhibition gallery row. */
export type GalleryItem =
  | { kind: 'image'; id: string; media: Media; caption?: string }
  | {
      kind: 'video';
      id: string;
      caption?: string;
      /** YouTube/Vimeo embed URL (privacy-friendly domains). */
      embedUrl?: string;
      /** Uploaded video file. */
      file?: { url: string; mimeType?: string };
      poster?: Media;
    };

/** A file visitors can download (e.g. a PDF). */
export type FileDownload = { url: string; filename: string; sizeLabel?: string };

/** Exhibition page: card data plus the long-form content. */
export type ExhibitionDetail = Exhibition & {
  body: RichTextContent;
  gallery: GalleryItem[];
  /** Downloadable poster, when one is uploaded. */
  posterPdf?: FileDownload;
  /** Related links, shown on the page (embedded or as cards). */
  links?: EmbeddedLink[];
};

/** A digital design project (Figma prototype), as listed. */
export type DigitalProduct = {
  id: string;
  title: string;
  slug: string;
  /** `/digital-design/<slug>` */
  href: string;
  /** What it is in a few words, e.g. "Safety Map App". */
  tagline?: string;
  excerpt?: string;
};

/** Digital product page: card data plus the prototype and long-form text. */
export type DigitalProductDetail = DigitalProduct & {
  /** The Figma link as shared (opens Figma). */
  figmaUrl: string;
  /** Figma's embed player URL; undefined if the link isn't a supported Figma URL. */
  embedUrl?: string;
  /** Case study (rich text), shown under the prototype. */
  body: RichTextContent;
  /** Case study pages (images), shown whole one after another. */
  caseStudy: Media[];
};

/** A name in the home page Publications section. */
export type Publication = {
  id: string;
  /** e.g. "About Refugees, by Refugees - Photography Exhibition". */
  name: string;
  /** Its page, `/publications/<slug>` (sample names have none). */
  href?: string;
};

/** A material published about a publication, listed on its page. */
export type PublishedMaterial = {
  id: string;
  /** e.g. "STERN | 48/21 | 2021". */
  source?: string;
  title: string;
  /** Where to read it (external). */
  href?: string;
};

/** A pasted link, resolved for display (see `toEmbeddedLink`). */
export type EmbeddedLink = {
  url: string;
  /** e.g. "witnesschange.org". */
  host: string;
  /** Page title, when it could be read. */
  title?: string;
  /** Set when it can be shown on the site; otherwise it is shown as a card. */
  embedUrl?: string;
  /** `player`: YouTube/Vimeo/Figma player. `page`: the page itself, framed. */
  kind?: 'player' | 'page';
};

/** Publication page: its links (shown on the page) and published materials. */
export type PublicationDetail = {
  id: string;
  /** e.g. "EXHIBITIONS/COLLABORATIONS". */
  label?: string;
  /** e.g. "RE-ACT! Heinrich Boell Stiftung Thessaloniki // GREECE | 30/06/2022 - 05/07/2022". */
  subtitle?: string;
  name: string;
  slug: string;
  /** Uploaded image (e.g. a screenshot of the article); opens the first link when there is one. */
  preview?: { image: Media; href?: string; host?: string };
  /** The links shown on the page (without the one the preview opens). */
  links: EmbeddedLink[];
  articles: PublishedMaterial[];
};

/** A photography project, as shown in the home page Photography section. */
export type Photograph = {
  id: string;
  /** Project name, e.g. "Documentary | Photojournalism". */
  title: string;
  /** Optional quote, shown large on the home page. */
  quote?: string;
  slug: string;
  /** `/photography/<slug>` */
  href: string;
  /** Cover photo. */
  image: Media;
  /** Short description. */
  caption?: string;
};

/** Photo collection page: card data plus the project text and all photos. */
export type PhotoCollectionDetail = Photograph & {
  body: RichTextContent;
  gallery: GalleryItem[];
};

/** A card in the home page Films section (feature + compact list). */
export type Insight = {
  id: string;
  title: string;
  category: string;
  excerpt?: string;
  /** ISO date (a film's release date). */
  publishedAt?: string;
  href: string;
  image: Media;
};

export type SiteSettings = {
  name: string;
  description: string;
  navigation: NavigationTree;
  primaryCta?: Link;
  footerNavigation: Link[];
  socialLinks: SocialLink[];
  /** Footer contact lines (free text); `href` when the line is an email, phone or link. */
  contact: ContactLine[];
  footerStatement?: string;
  /** Footer "Send a message" box; the button is a mailto: link (hidden without an email). */
  message: {
    heading: string;
    text?: string;
    button: string;
    href?: string;
  };
};

/**
 * Homepage composition. Only the hero is required; sections missing in the
 * CMS fall back to placeholder content (see `getHomePage`).
 */
export type HomePage = {
  hero: {
    /** Display headline; `\n` separates lines on wide screens. */
    headline: string;
    eyebrow?: string;
    intro?: string;
    image: Media;
  };
  /** Lime band: heading + text from the Bio page, button from Selected work. */
  statement?: {
    heading: string;
    text?: string;
    cta?: Link;
  };
  /** Filled automatically from exhibition documents (featured first, then newest). */
  exhibitions?: {
    eyebrow?: string;
    heading: string;
    intro?: string;
    lead: Exhibition;
    items: Exhibition[];
    /** `/exhibition`, when there are more exhibitions than the home page shows. */
    allHref?: string;
  };
  services?: {
    eyebrow?: string;
    heading: string;
    intro?: string;
    image: Media;
    /** Filled automatically from digital products (by position, max 4). */
    items: DigitalProduct[];
    cta?: Link;
  };
  /** Text from the Publications page, names/logos from publication documents. */
  publications?: {
    eyebrow?: string;
    heading: string;
    intro?: string;
    items: Publication[];
  };
  photography?: Photograph[];
  insights?: {
    eyebrow?: string;
    heading: string;
    items: Insight[];
    cta?: Link;
  };
};
