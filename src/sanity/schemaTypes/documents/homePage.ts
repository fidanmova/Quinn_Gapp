import { defineField, defineType } from 'sanity';

const sectionHeader = [
  defineField({ name: 'eyebrow', type: 'string' }),
  defineField({ name: 'heading', type: 'string', validation: (r) => r.required() }),
];

/** Singleton: homepage composition. Collections are referenced, not duplicated. */
export const homePage = defineType({
  name: 'homePage',
  title: 'Home page',
  type: 'document',
  fields: [
    defineField({
      name: 'hero',
      type: 'object',
      validation: (r) => r.required(),
      fields: [
        defineField({
          name: 'headline',
          type: 'text',
          rows: 2,
          description: 'Short and bold — 2 to 4 words per line. Each line break starts a new line.',
          validation: (r) => r.required().max(40),
        }),
        defineField({
          name: 'eyebrow',
          title: 'Label',
          type: 'text',
          rows: 2,
          description: 'Small uppercase text beside the intro. Press Enter for a new line.',
        }),
        defineField({
          name: 'intro',
          type: 'text',
          rows: 4,
          description: 'Press Enter for a new line; an empty line adds space between lines.',
          validation: (r) => r.max(240),
        }),
        defineField({ name: 'image', type: 'mediaImage', validation: (r) => r.required() }),
      ],
    }),
    defineField({
      name: 'statement',
      type: 'object',
      fields: [
        defineField({
          name: 'text',
          type: 'text',
          rows: 3,
          validation: (r) => r.required().max(160),
        }),
        defineField({ name: 'cta', type: 'link' }),
      ],
    }),
    defineField({
      name: 'services',
      type: 'object',
      fields: [
        ...sectionHeader,
        defineField({ name: 'intro', type: 'text', rows: 3 }),
        defineField({ name: 'image', type: 'mediaImage', validation: (r) => r.required() }),
        defineField({
          name: 'items',
          type: 'array',
          of: [{ type: 'reference', to: [{ type: 'service' }] }],
          validation: (r) => r.max(6),
        }),
        defineField({ name: 'cta', type: 'link' }),
      ],
    }),
    defineField({
      name: 'clients',
      type: 'object',
      fields: [
        ...sectionHeader,
        defineField({ name: 'intro', type: 'string' }),
        defineField({
          name: 'items',
          type: 'array',
          of: [{ type: 'reference', to: [{ type: 'client' }] }],
        }),
      ],
    }),
    defineField({
      name: 'testimonials',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'testimonial' }] }],
    }),
    defineField({
      name: 'statistics',
      type: 'object',
      fields: [
        ...sectionHeader,
        defineField({
          name: 'items',
          type: 'array',
          of: [{ type: 'statistic' }],
          validation: (r) => r.max(4),
        }),
      ],
    }),
    defineField({
      name: 'insights',
      type: 'object',
      description: 'Shows the three most recent insights.',
      fields: [...sectionHeader, defineField({ name: 'cta', type: 'link' })],
    }),
    defineField({
      name: 'closing',
      type: 'array',
      of: [{ type: 'closingPanel' }],
      validation: (r) => r.max(2),
    }),
  ],
  preview: { prepare: () => ({ title: 'Home page' }) },
});
