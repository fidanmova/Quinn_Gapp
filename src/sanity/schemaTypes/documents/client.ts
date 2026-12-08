import { defineField, defineType } from 'sanity';

export const client = defineType({
  name: 'client',
  title: 'Client',
  type: 'document',
  fields: [
    defineField({ name: 'name', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'logo',
      type: 'mediaImage',
      description:
        'Single-color white logo on a transparent background (SVG preferred). Without a logo, the name is set as a wordmark.',
    }),
  ],
  preview: { select: { title: 'name', media: 'logo' } },
});
