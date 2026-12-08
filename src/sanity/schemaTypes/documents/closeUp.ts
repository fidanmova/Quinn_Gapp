import { ImagesIcon } from '@sanity/icons/Images';
import { defineField, defineType } from 'sanity';

import {
  bodyField,
  coverImageField,
  excerptField,
  galleryField,
  newestFirst,
  slugField,
  titleField,
} from '../fields';

/** Entries of the Close up section: in-depth features with text and images. */
export const closeUp = defineType({
  name: 'closeUp',
  title: 'Close up entry',
  type: 'document',
  icon: ImagesIcon,
  fields: [
    titleField,
    slugField,
    defineField({ name: 'date', type: 'date' }),
    coverImageField,
    excerptField,
    bodyField,
    galleryField,
  ],
  orderings: newestFirst('date'),
  preview: { select: { title: 'title', subtitle: 'date', media: 'coverImage' } },
});
