import { DocumentIcon } from '@sanity/icons/Document';
import { defineField, defineType } from 'sanity';

import { bodyField } from '../fields';

/**
 * Landing page of a site section (Publications, Exhibition, …). One
 * reusable type; each section's page is a fixed document (`page-<section>`)
 * opened from its folder in the Studio.
 */
export const sectionPage = defineType({
  name: 'sectionPage',
  title: 'Section page',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      description: 'Page heading.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'homeHeading',
      title: 'Home page heading',
      type: 'string',
      description:
        'The large heading of the home page Publications section, e.g. "In good company." The title above is the small label over it, the introduction the text under it.',
      // Only the Publications page feeds a home page section with its own heading.
      hidden: ({ document }) => !document?._id.endsWith('page-publications'),
    }),
    defineField({
      name: 'intro',
      type: 'text',
      rows: 3,
      description: 'Short introduction under the heading.',
    }),
    defineField({
      name: 'heroImage',
      title: 'Header image',
      type: 'mediaImage',
      // The Publications page only feeds the home page section, which has no image.
      hidden: ({ document }) => Boolean(document?._id.endsWith('page-publications')),
    }),
    defineField({
      name: 'cta',
      title: 'Button',
      type: 'link',
      description:
        'Optional button. On "Selected work" this is the button in the home page statement band.',
      hidden: ({ document }) => Boolean(document?._id.endsWith('page-publications')),
    }),
    bodyField,
    defineField({
      name: 'seoDescription',
      title: 'Search description',
      type: 'text',
      rows: 2,
      description: 'Shown by search engines. Falls back to the introduction.',
      validation: (rule) => rule.max(180),
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'intro', media: 'heroImage' } },
});
