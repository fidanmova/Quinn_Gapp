import { defineField, defineType } from 'sanity';

/** Label + destination. `href` accepts site paths ("/work") and absolute URLs. */
export const link = defineType({
  name: 'link',
  title: 'Link',
  type: 'object',
  fields: [
    defineField({ name: 'label', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'href',
      title: 'URL or path',
      type: 'string',
      description: 'A site path such as /work, or a full URL.',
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
  preview: { select: { title: 'label', subtitle: 'href' } },
});
