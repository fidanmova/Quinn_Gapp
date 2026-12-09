import { MobileDeviceIcon } from '@sanity/icons/MobileDevice';
import { defineField, defineType } from 'sanity';

import { isFigmaUrl } from '../../../utils/figma';
import { bodyField, excerptField, slugField, titleField } from '../fields';

/**
 * Digital design projects. Listed on the home page (Digital Design section)
 * and at /digital-design; each page at /digital-design/<slug> embeds the
 * Figma prototype so visitors can click through it on the site.
 */
export const digitalProduct = defineType({
  name: 'digitalProduct',
  title: 'Digital product',
  type: 'document',
  icon: MobileDeviceIcon,
  fields: [
    titleField,
    slugField,
    defineField({
      name: 'tagline',
      type: 'string',
      description: 'What it is, in a few words, e.g. "Safety Map App".',
      validation: (rule) => rule.max(60),
    }),
    excerptField,
    defineField({
      name: 'figmaUrl',
      title: 'Figma link',
      type: 'url',
      description:
        'Paste the prototype share link (Share → Copy link). In Figma, set sharing to "Anyone with the link can view", otherwise visitors only see a login screen.',
      validation: (rule) =>
        rule
          .required()
          .custom((url) =>
            !url || isFigmaUrl(url) ? true : 'Use a Figma prototype or design link.',
          ),
    }),
    defineField({
      ...bodyField,
      description: 'Optional. More about the project, shown above the prototype.',
    }),
    defineField({
      name: 'sortOrder',
      title: 'Position',
      type: 'number',
      description: 'Lower numbers come first. The first four appear on the home page.',
      validation: (rule) => rule.integer().min(0),
    }),
  ],
  orderings: [
    { title: 'Position', name: 'sortOrderAsc', by: [{ field: 'sortOrder', direction: 'asc' }] },
  ],
  preview: { select: { title: 'title', subtitle: 'tagline' } },
});
