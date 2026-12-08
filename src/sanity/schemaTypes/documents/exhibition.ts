import { CalendarIcon } from '@sanity/icons/Calendar';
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

/**
 * Exhibitions appear on the home page automatically (featured first, then
 * newest) and each gets its own page at /exhibition/<slug>. Current / upcoming
 * / archive are derived from the dates — there is no status field to keep in sync.
 */
export const exhibition = defineType({
  name: 'exhibition',
  title: 'Exhibition',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    titleField,
    slugField,
    defineField({ name: 'venue', type: 'string' }),
    defineField({ name: 'city', type: 'string' }),
    defineField({ name: 'startDate', type: 'date', validation: (rule) => rule.required() }),
    defineField({
      name: 'endDate',
      type: 'date',
      validation: (rule) =>
        rule.custom((end, context) => {
          const start = (context.document as { startDate?: string } | undefined)?.startDate;
          return end && start && end < start ? 'End date must be after the start date.' : true;
        }),
    }),
    defineField({
      ...coverImageField,
      description:
        'Shown on the home page and at the top of the exhibition page. Landscape works best.',
      validation: (rule) => rule.required(),
    }),
    excerptField,
    bodyField,
    galleryField,
    defineField({
      name: 'featured',
      title: 'Feature on home page',
      type: 'boolean',
      description:
        'Shows this exhibition first and largest on the home page. Otherwise exhibitions appear newest first.',
      initialValue: false,
    }),
  ],
  orderings: newestFirst('startDate'),
  preview: {
    select: {
      title: 'title',
      venue: 'venue',
      city: 'city',
      start: 'startDate',
      media: 'coverImage',
      featured: 'featured',
    },
    prepare: ({ title, venue, city, start, media, featured }) => ({
      title: featured ? `★ ${title}` : title,
      subtitle: [start, venue, city].filter(Boolean).join(' · '),
      media,
    }),
  },
});
