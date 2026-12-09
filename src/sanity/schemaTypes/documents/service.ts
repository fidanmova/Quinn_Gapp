import { defineField, defineType } from 'sanity';

export const service = defineType({
  name: 'service',
  title: 'Digital design item',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'summary',
      type: 'text',
      rows: 2,
      validation: (rule) => rule.required().max(140),
    }),
  ],
  preview: { select: { title: 'title', subtitle: 'summary' } },
});
