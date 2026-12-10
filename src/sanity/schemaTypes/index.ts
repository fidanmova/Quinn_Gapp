import type { SchemaTypeDefinition } from 'sanity';

import { contactDetails } from './documents/contactDetails';
import { digitalProduct } from './documents/digitalProduct';
import { exhibition } from './documents/exhibition';
import { film } from './documents/film';
import { homePage } from './documents/homePage';
import { photoCollection } from './documents/photoCollection';
import { publication } from './documents/publication';
import { sectionPage } from './documents/sectionPage';
import { siteSettings } from './documents/siteSettings';
import { socialMedia } from './documents/socialMedia';
import { galleryImage } from './objects/galleryImage';
import { galleryVideo } from './objects/galleryVideo';
import { link } from './objects/link';
import { mediaImage } from './objects/mediaImage';
import { navItem } from './objects/navItem';
import { richText } from './objects/richText';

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
  contactDetails,
  socialMedia,
  // Home page content
  // Section entries
  publication,
  exhibition,
  film,
  photoCollection,
  digitalProduct,
  // Objects
  link,
  mediaImage,
  navItem,
  richText,
  galleryImage,
  galleryVideo,
];

/**
 * Types edited only as fixed documents opened from `structure.ts`: they can't be
 * created from "New document", duplicated or deleted.
 */
export const singletonTypes = new Set([
  'siteSettings',
  'homePage',
  'sectionPage',
  'contactDetails',
  'socialMedia',
]);
