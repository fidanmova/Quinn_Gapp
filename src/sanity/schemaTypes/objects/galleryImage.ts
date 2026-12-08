import { ImageIcon } from '@sanity/icons/Image';
import { defineField, defineType } from 'sanity';

/**
 * Image in a gallery. Unlike `mediaImage`, alt text is optional so many images
 * can be uploaded at once; the site describes un-captioned images from the
 * exhibition title ("<title>, gallery image 3").
 */
export const galleryImage = defineType({
  name: 'galleryImage',
  title: 'Image',
  type: 'image',
  icon: ImageIcon,
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text (optional)',
      type: 'string',
      description: 'Describe the image for people who cannot see it. Recommended, not required.',
    }),
    defineField({
      name: 'caption',
      type: 'string',
      description: 'Optional, shown under the image.',
    }),
  ],
});
