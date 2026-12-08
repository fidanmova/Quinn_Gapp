import { BookIcon } from '@sanity/icons/Book';
import { defineField, defineType } from 'sanity';

import {
  bodyField,
  coverImageField,
  excerptField,
  newestFirst,
  slugField,
  titleField,
} from '../fields';

export const publication = defineType({
  name: 'publication',
  title: 'Publication',
  type: 'document',
  icon: BookIcon,
  fields: [
    titleField,
    slugField,
    defineField({
      name: 'category',
      type: 'string',
      options: {
        list: ['Book', 'Article', 'Essay', 'Interview'],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'publishedAt', title: 'Publication date', type: 'date' }),
    defineField({ name: 'publisher', title: 'Publisher / outlet', type: 'string' }),
    coverImageField,
    excerptField,
    bodyField,
    defineField({ name: 'externalUrl', title: 'Link to read or buy', type: 'url' }),
  ],
  orderings: newestFirst('publishedAt'),
  preview: { select: { title: 'title', subtitle: 'category', media: 'coverImage' } },
});
