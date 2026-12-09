import { defineField, defineType } from 'sanity';

export const testimonial = defineType({
  name: 'testimonial',
  title: 'Testimonial',
  type: 'document',
  fields: [
    defineField({
      name: 'quote',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required().max(320),
    }),
    defineField({ name: 'author', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'role',
      title: 'Role & organization',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'image', type: 'mediaImage', description: 'Square-friendly image.' }),
  ],
  preview: { select: { title: 'author', subtitle: 'role', media: 'image' } },
});
