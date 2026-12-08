import { defineArrayMember, defineField, defineType } from 'sanity';

import { initialNavigationDocuments } from '../../../content/placeholder/navigation';

/** Singleton: global navigation, contact details and footer content. */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  groups: [
    { name: 'general', title: 'General', default: true },
    { name: 'navigation', title: 'Navigation' },
    { name: 'footer', title: 'Footer' },
  ],
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      group: 'general',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 2,
      group: 'general',
      description: 'Default meta description.',
      validation: (r) => r.required().max(180),
    }),
    defineField({
      name: 'navigation',
      title: 'Main navigation',
      type: 'array',
      group: 'navigation',
      description:
        'Drag to reorder. Add submenu items to any entry to give it a dropdown; switch off "Visible" to hide an entry.',
      of: [defineArrayMember({ type: 'navItem' })],
      initialValue: initialNavigationDocuments,
      validation: (r) => r.max(10).warning('More than 10 top-level items will crowd the header.'),
    }),
    defineField({
      name: 'primaryCta',
      title: 'Header button',
      type: 'link',
      group: 'navigation',
      description:
        'Optional outlined button after the menu. Leave empty if Contact is already in the menu.',
    }),
    defineField({
      name: 'footerStatement',
      type: 'string',
      group: 'footer',
      validation: (r) => r.max(140),
    }),
    defineField({
      name: 'footerNavigation',
      type: 'array',
      of: [{ type: 'link' }],
      group: 'footer',
    }),
    defineField({ name: 'legalLinks', type: 'array', of: [{ type: 'link' }], group: 'footer' }),
    defineField({
      name: 'socialLinks',
      type: 'array',
      of: [{ type: 'socialLink' }],
      group: 'footer',
    }),
    defineField({
      name: 'contact',
      type: 'object',
      group: 'footer',
      fields: [
        defineField({ name: 'email', type: 'string', validation: (r) => r.required().email() }),
        defineField({ name: 'phone', type: 'string' }),
        defineField({ name: 'address', type: 'text', rows: 3 }),
      ],
    }),
    defineField({
      name: 'newsletter',
      type: 'object',
      group: 'footer',
      fields: [
        defineField({ name: 'heading', type: 'string' }),
        defineField({ name: 'text', type: 'string' }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
});
