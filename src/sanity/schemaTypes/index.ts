import type { SchemaTypeDefinition } from 'sanity';

import { client } from './documents/client';
import { digitalProduct } from './documents/digitalProduct';
import { exhibition } from './documents/exhibition';
import { film } from './documents/film';
import { homePage } from './documents/homePage';
import { insight } from './documents/insight';
import { publication } from './documents/publication';
import { sectionPage } from './documents/sectionPage';
import { siteSettings } from './documents/siteSettings';
import { testimonial } from './documents/testimonial';
import { closingPanel } from './objects/closingPanel';
import { galleryImage } from './objects/galleryImage';
import { galleryVideo } from './objects/galleryVideo';
import { link } from './objects/link';
import { mediaImage } from './objects/mediaImage';
import { navItem } from './objects/navItem';
import { richText } from './objects/richText';
import { socialLink } from './objects/socialLink';
import { statistic } from './objects/statistic';

/**
 * All Studio schema types. Convention:
 * - `documents/` — top-level document types (one file each, `defineType`)
 * - `objects/`   — reusable object/field types shared between documents
 * - `fields.ts`  — shared field definitions for section entries
 * Register every type in this array; place it in the Studio in `../structure.ts`.
 */
export const schemaTypes: SchemaTypeDefinition[] = [
  // Fixed documents
  siteSettings,
  homePage,
  sectionPage,
  // Home page content
  client,
  testimonial,
  insight,
  // Section entries
  publication,
  exhibition,
  film,
  digitalProduct,
  // Objects
  link,
  mediaImage,
  navItem,
  richText,
  socialLink,
  statistic,
  closingPanel,
  galleryImage,
  galleryVideo,
];

/**
 * Types edited only as fixed documents opened from `structure.ts`: they can't be
 * created from "New document", duplicated or deleted.
 */
export const singletonTypes = new Set(['siteSettings', 'homePage', 'sectionPage']);
