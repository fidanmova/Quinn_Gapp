import { BookIcon } from '@sanity/icons/Book';
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';
import { defineArrayMember, defineField, defineType } from 'sanity';

import { slugField } from '../fields';

/**
 * A publication, e.g. "About Refugees, by Refugees - Photography Exhibition".
 * Every published one appears in the home page Publications section (names
 * grid), in the order dragged in the Studio, and has its own page at
 * /publications/<slug> with its links and the materials published about it.
 */
export const publication = defineType({
  name: 'publication',
  title: 'Publication',
  type: 'document',
  icon: BookIcon,
  fields: [
    defineField({
      name: 'label',
      title: 'Small label',
      type: 'string',
      description: 'Optional. At the very top of its page, e.g. "EXHIBITIONS/COLLABORATIONS".',
    }),
    defineField({
      name: 'subtitle',
      title: 'Line above the name',
      type: 'string',
      description:
        'Optional. e.g. "RE-ACT! Heinrich Boell Stiftung Thessaloniki // GREECE | 30/06/2022 - 05/07/2022".',
    }),
    defineField({
      name: 'name',
      type: 'string',
      description:
        'e.g. "About Refugees, by Refugees - Photography Exhibition". Shown in the home page Publications section and as the heading of its page.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      ...slugField,
      title: 'Page address',
      description:
        'The end of the page link (/publications/…). Click "Generate" to create it from the name.',
      options: { source: 'name', maxLength: 96 },
    }),
    defineField({
      name: 'links',
      type: 'array',
      description:
        'Optional. Paste the page links; each is shown inside its page (YouTube/Vimeo play there). Sites that do not allow this (e.g. stern) appear as a card with an "Open" button.',
      of: [defineArrayMember({ type: 'url', title: 'Link' })],
    }),
    defineField({
      name: 'previewImage',
      title: 'Preview image',
      type: 'mediaImage',
      description:
        'Optional, for any publication — e.g. when its link cannot be shown on the page (stern, The Guardian). Upload a screenshot or scan of the article: it is shown whole, and clicking it opens the first link (if there is one) instead of showing that link.',
    }),
    defineField({
      name: 'articles',
      title: 'Published materials',
      type: 'array',
      description: 'Listed on its page. Drag to reorder.',
      of: [
        defineArrayMember({
          name: 'article',
          title: 'Published material',
          type: 'object',
          fields: [
            defineField({
              name: 'source',
              type: 'string',
              description: 'e.g. "STERN | 48/21 | 2021" or "THE GUARDIAN | 2021".',
            }),
            defineField({
              name: 'title',
              type: 'string',
              description:
                'e.g. ‘Never stop dreaming’: refugees get behind the camera – in pictures',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'url',
              title: 'Link',
              type: 'url',
              description: 'Where to read it (opens in a new tab).',
            }),
          ],
          preview: { select: { title: 'title', subtitle: 'source' } },
        }),
      ],
    }),
    // Hidden; set by dragging in Studio (Publications → Publications).
    orderRankField({ type: 'publication', newItemPosition: 'after' }),
  ],
  orderings: [orderRankOrdering],
  preview: { select: { title: 'name' } },
});
