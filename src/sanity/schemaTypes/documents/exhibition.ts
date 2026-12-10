import { CalendarIcon } from '@sanity/icons/Calendar';
import { defineArrayMember, defineField, defineType } from 'sanity';

import { GalleryInput } from '../../components/GalleryInput';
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
    defineField({
      name: 'kind',
      title: 'Type',
      type: 'string',
      description: 'Sorts it into "Exhibitions" or "Collaborations" in the Studio.',
      options: {
        list: [
          { title: 'Exhibition', value: 'exhibition' },
          { title: 'Collaboration', value: 'collaboration' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'exhibition',
    }),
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
    defineField({
      name: 'links',
      type: 'array',
      description:
        'Optional. Paste related page links (articles, reports, videos). Each is shown on the page — inside it when the site allows (YouTube/Vimeo play there), otherwise as a card with an "Open" button.',
      of: [defineArrayMember({ type: 'url', title: 'Link' })],
    }),
    defineField({
      ...galleryField,
      title: 'Gallery',
      description:
        'Images and videos (YouTube, Vimeo or uploaded). Shown as a row under the text; visitors browse with arrows. Add as many as you like and drag to reorder.',
      of: [
        defineArrayMember({ type: 'galleryImage' }),
        defineArrayMember({ type: 'galleryVideo' }),
      ],
      components: { input: GalleryInput },
    }),
    defineField({
      name: 'posterPdf',
      title: 'Poster (PDF)',
      type: 'file',
      description:
        'Optional. Visitors can download it from the exhibition page ("Download poster").',
      options: { accept: 'application/pdf' },
    }),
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
