import { ImagesIcon } from '@sanity/icons/Images';
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list';
import { defineArrayMember, defineField, defineType } from 'sanity';

import { GalleryInput } from '../../components/GalleryInput';
import { bodyField, galleryField, slugField } from '../fields';

/**
 * A photography project. Every published project appears in the home page
 * Photography section automatically, in the order set by dragging in the
 * Studio list (`orderRank`); each has its own
 * page at /photography/<slug> with the project text and all its photos.
 */
export const photoCollection = defineType({
  name: 'photoCollection',
  title: 'Photography project',
  type: 'document',
  icon: ImagesIcon,
  fieldsets: [
    { name: 'text', title: 'Text', options: { collapsible: false } },
    { name: 'photos', title: 'Photos', options: { collapsible: false } },
  ],
  fields: [
    defineField({
      name: 'name',
      title: 'Project name',
      type: 'string',
      fieldset: 'text',
      description:
        'e.g. "Documentary | Photojournalism". Large lime heading on the project page; small label on the home page.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      ...slugField,
      title: 'Page address',
      fieldset: 'text',
      description:
        'The end of the page link (/photography/…). Click "Generate" to create it from the project name.',
      options: { source: 'name', maxLength: 96 },
    }),
    defineField({
      name: 'quote',
      type: 'string',
      fieldset: 'text',
      description:
        'Optional, e.g. “I regret that it takes a life to learn how to live” (Jonathan Safran Foer). Shown large on the home page.',
    }),
    defineField({
      name: 'caption',
      title: 'Short description',
      type: 'text',
      rows: 3,
      fieldset: 'text',
      description:
        'One or two sentences about the project. Shown on the home page only (also used as the page description for search engines and link previews).',
      validation: (rule) => rule.max(320),
    }),
    defineField({
      ...bodyField,
      title: 'Project text',
      fieldset: 'text',
      description:
        'Optional. More information about the project (place, time, background). Shown on the project page next to the project name.',
    }),
    defineField({
      name: 'image',
      title: 'Cover photo',
      type: 'mediaImage',
      fieldset: 'photos',
      description:
        'Shown square on the home page; set the hotspot to choose the crop. Also used when the page is shared.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      ...galleryField,
      title: 'Photos',
      fieldset: 'photos',
      description:
        'All photos of the project, shown one by one on its page. Use "Upload images…" to add many at once; drag to reorder. Videos (YouTube/Vimeo or uploaded) work too.',
      of: [
        defineArrayMember({ type: 'galleryImage' }),
        defineArrayMember({ type: 'galleryVideo' }),
      ],
      components: { input: GalleryInput },
    }),
    // Hidden; set by dragging in Studio (Film & Photography → Photography projects).
    orderRankField({ type: 'photoCollection', newItemPosition: 'after' }),
  ],
  orderings: [orderRankOrdering],
  preview: { select: { title: 'name', subtitle: 'quote', media: 'image' } },
});
