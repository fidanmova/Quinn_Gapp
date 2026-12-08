import { VideoIcon } from '@sanity/icons/Video';
import { defineField, defineType } from 'sanity';

import {
  bodyField,
  coverImageField,
  excerptField,
  newestFirst,
  slugField,
  titleField,
} from '../fields';

/** Entries of the Docu section. */
export const documentary = defineType({
  name: 'documentary',
  title: 'Docu entry',
  type: 'document',
  icon: VideoIcon,
  fields: [
    titleField,
    slugField,
    defineField({
      name: 'category',
      type: 'string',
      options: {
        list: ['Film', 'Documentary', 'Interview'],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'releaseDate', type: 'date' }),
    defineField({
      name: 'videoUrl',
      title: 'Video link',
      type: 'url',
      description: 'YouTube, Vimeo or another hosted video.',
    }),
    defineField({ ...coverImageField, title: 'Poster image' }),
    excerptField,
    bodyField,
  ],
  orderings: newestFirst('releaseDate'),
  preview: { select: { title: 'title', subtitle: 'category', media: 'coverImage' } },
});
