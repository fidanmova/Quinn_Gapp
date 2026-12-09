import { ImagesIcon } from '@sanity/icons/Images';
import { defineArrayMember, defineField, defineType } from 'sanity';

import { GalleryInput } from '../../components/GalleryInput';
import { bodyField, galleryField, slugField, titleField } from '../fields';

/**
 * A photography project. Shown in the home page Photography section (Home
 * page → Photography picks them and sets their order); each has its own page
 * at /photography/<slug> with the project text and all its photos.
 */
export const photoCollection = defineType({
  name: 'photoCollection',
  title: 'Photo collection',
  type: 'document',
  icon: ImagesIcon,
  fields: [
    titleField,
    slugField,
    defineField({
      name: 'details',
      type: 'string',
      description: 'Category line above the title, e.g. "Documentary | Photojournalism".',
    }),
    defineField({
      name: 'image',
      title: 'Cover photo',
      type: 'mediaImage',
      description:
        'Shown square on the home page; set the hotspot to choose the crop. Also used for sharing.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'caption',
      title: 'Short description',
      type: 'text',
      rows: 3,
      description:
        'Optional. One or two sentences, shown on the home page and at the top of the page.',
      validation: (rule) => rule.max(320),
    }),
    defineField({
      ...bodyField,
      description: 'Optional. More about the project, shown on its page.',
    }),
    defineField({
      ...galleryField,
      title: 'Photos',
      description:
        'All photos of the collection (videos from YouTube/Vimeo or uploaded work too). Use "Upload images…" to add many at once; drag to reorder.',
      of: [
        defineArrayMember({ type: 'galleryImage' }),
        defineArrayMember({ type: 'galleryVideo' }),
      ],
      components: { input: GalleryInput },
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'details', media: 'image' } },
});
