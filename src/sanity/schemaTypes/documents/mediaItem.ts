import { DownloadIcon } from '@sanity/icons/Download';
import { defineField, defineType } from 'sanity';

import { excerptField, newestFirst, titleField } from '../fields';

/** Entries of the Media section: press coverage, videos, photography and downloads. */
export const mediaItem = defineType({
  name: 'mediaItem',
  title: 'Media item',
  type: 'document',
  icon: DownloadIcon,
  fields: [
    titleField,
    defineField({
      name: 'category',
      type: 'string',
      options: {
        list: ['Press', 'Video', 'Photography', 'Download'],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'date', type: 'date' }),
    defineField({ name: 'source', title: 'Source / outlet', type: 'string' }),
    defineField({ name: 'url', title: 'Link', type: 'url' }),
    defineField({
      name: 'file',
      type: 'file',
      description: 'For downloads such as press kits or high-resolution images.',
      hidden: ({ document }) => document?.category !== 'Download',
    }),
    defineField({ name: 'image', type: 'mediaImage' }),
    excerptField,
  ],
  orderings: newestFirst('date'),
  preview: { select: { title: 'title', subtitle: 'category', media: 'image' } },
});
