import { defineField, defineType } from 'sanity';

/** One half of the closing call-to-action band. */
export const closingPanel = defineType({
  name: 'closingPanel',
  title: 'Call to action',
  type: 'object',
  fields: [
    defineField({ name: 'heading', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'text', type: 'string' }),
    defineField({
      name: 'cta',
      title: 'Link',
      type: 'link',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: 'heading', subtitle: 'cta.label' } },
});
