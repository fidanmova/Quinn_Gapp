import { defineArrayMember, defineField, defineType } from 'sanity';

/** Editorial body copy: paragraphs, headings, quotes, lists, links and inline images. */
export const richText = defineType({
  name: 'richText',
  title: 'Text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Paragraph', value: 'normal' },
        { title: 'Heading', value: 'h2' },
        { title: 'Subheading', value: 'h3' },
        { title: 'Quote', value: 'blockquote' },
      ],
      marks: {
        decorators: [
          { title: 'Bold', value: 'strong' },
          { title: 'Italic', value: 'em' },
        ],
        annotations: [
          {
            name: 'link',
            title: 'Link',
            type: 'object',
            fields: [
              defineField({
                name: 'href',
                title: 'URL or path',
                type: 'string',
                validation: (rule) =>
                  rule
                    .required()
                    .custom((value) =>
                      !value || /^(\/|https?:\/\/|mailto:|tel:)/.test(value)
                        ? true
                        : 'Start with /, https://, mailto: or tel:',
                    ),
              }),
            ],
          },
        ],
      },
    }),
    defineArrayMember({ type: 'mediaImage' }),
  ],
});
