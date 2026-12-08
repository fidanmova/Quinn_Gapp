import { defineField } from 'sanity';

/**
 * Field definitions shared by the section entry types, so every collection
 * edits the same way and queries can rely on the same names.
 */
export const titleField = defineField({
  name: 'title',
  type: 'string',
  validation: (rule) => rule.required(),
});

export const slugField = defineField({
  name: 'slug',
  type: 'slug',
  description: 'Used in the page URL. Click "Generate" to create it from the title.',
  options: { source: 'title', maxLength: 96 },
  validation: (rule) => rule.required(),
});

export const excerptField = defineField({
  name: 'excerpt',
  title: 'Short description',
  type: 'text',
  rows: 3,
  description: 'One or two sentences for lists and previews.',
  validation: (rule) => rule.max(240),
});

export const coverImageField = defineField({
  name: 'coverImage',
  title: 'Cover image',
  type: 'mediaImage',
});

export const bodyField = defineField({ name: 'body', title: 'Text', type: 'richText' });

export const galleryField = defineField({
  name: 'gallery',
  type: 'array',
  of: [{ type: 'mediaImage' }],
  options: { layout: 'grid' },
});

/** Newest first, by the given date field. */
export const newestFirst = (field: string) => [
  { title: 'Newest first', name: `${field}Desc`, by: [{ field, direction: 'desc' as const }] },
];
