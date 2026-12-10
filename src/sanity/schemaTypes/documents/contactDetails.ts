import { EnvelopeIcon } from '@sanity/icons/Envelope';
import { defineArrayMember, defineField, defineType } from 'sanity';

/**
 * Singleton: the Contact block in the site footer (the menu's Contact item
 * scrolls there). Free lines — email addresses, phone numbers and web links
 * in them become clickable automatically.
 */
export const contactDetails = defineType({
  name: 'contactDetails',
  title: 'Contact',
  type: 'document',
  icon: EnvelopeIcon,
  fieldsets: [
    {
      name: 'message',
      title: '"Send a message" box (footer, right)',
      description:
        'Invites visitors to write to you about work, collaborations or design projects. The button opens their email app with your address filled in.',
    },
  ],
  fields: [
    defineField({
      name: 'lines',
      title: 'Contact lines',
      type: 'array',
      description:
        'Shown in the footer under "Contact", in this order. Write anything (email, phone, address, studio name…); emails, phone numbers and links become clickable. Drag to reorder; remove a line to hide it.',
      of: [
        defineArrayMember({
          name: 'line',
          title: 'Line',
          type: 'object',
          fields: [
            defineField({
              name: 'text',
              title: 'Text',
              type: 'text',
              rows: 2,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: 'text' } },
        }),
      ],
    }),
    defineField({
      name: 'messageHeading',
      title: 'Heading',
      type: 'string',
      fieldset: 'message',
      placeholder: 'Work together',
    }),
    defineField({
      name: 'messageText',
      title: 'Text',
      type: 'text',
      rows: 2,
      fieldset: 'message',
      placeholder: 'Open to commissions, collaborations, design projects and new roles.',
    }),
    defineField({
      name: 'messageButton',
      title: 'Button label',
      type: 'string',
      fieldset: 'message',
      placeholder: 'Send a message',
    }),
    defineField({
      name: 'messageEmail',
      title: 'Email the button writes to',
      type: 'string',
      fieldset: 'message',
      description: 'Leave empty to use the first email in the contact lines above.',
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: 'messageSubject',
      title: 'Email subject',
      type: 'string',
      fieldset: 'message',
      description: 'Optional. Pre-filled subject line, e.g. "Hello from your website".',
    }),
  ],
  preview: { prepare: () => ({ title: 'Contact' }) },
});
