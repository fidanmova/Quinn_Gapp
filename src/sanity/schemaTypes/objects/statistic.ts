import { defineField, defineType } from 'sanity';

export const statistic = defineType({
  name: 'statistic',
  title: 'Statistic',
  type: 'object',
  fields: [
    defineField({ name: 'value', type: 'number', validation: (rule) => rule.required().min(0) }),
    defineField({ name: 'suffix', type: 'string', description: 'Optional, e.g. "+" or "%".' }),
    defineField({ name: 'label', type: 'string', validation: (rule) => rule.required() }),
  ],
  preview: {
    select: { value: 'value', suffix: 'suffix', label: 'label' },
    prepare: ({ value, suffix, label }) => ({
      title: `${value ?? ''}${suffix ?? ''}`,
      subtitle: label,
    }),
  },
});
