import { defineArrayMember, defineField, defineType } from 'sanity';

/**
 * Deepest level the site renders (top level = 1). Matches the projection depth
 * of `NAV_ITEM_FRAGMENT`; raise both together if deeper menus are ever needed.
 */
export const MAX_NAV_DEPTH = 3;

/**
 * Level of the items inside a `children` array, from its document path:
 * navigation[k].children → 2, navigation[k].children[k].children → 3, …
 */
const levelOfChildren = (path: readonly unknown[] = []) =>
  path.filter((segment) => segment === 'children').length + 1;

/**
 * One reusable, recursive navigation item. An item with enabled children
 * renders as a dropdown (desktop) / expandable group (mobile); without
 * children it is a plain link. Order = position in the list (drag to reorder).
 */
export const navItem = defineType({
  name: 'navItem',
  title: 'Navigation item',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      type: 'string',
      description: 'Shown in uppercase automatically — type it in normal case (e.g. "Close up").',
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: 'href',
      title: 'URL or path',
      type: 'string',
      description:
        'A site path such as /exhibition, #contact (scrolls to the footer contact), or a full URL. Optional when the item has submenu items — it then only opens its dropdown.',
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as { children?: unknown[] } | undefined;
          if (!value) {
            return parent?.children?.length ? true : 'Add a URL, or add submenu items.';
          }
          return /^(\/|#|https?:\/\/|mailto:|tel:)/.test(value)
            ? true
            : 'Start with /, #, https://, mailto: or tel:';
        }),
    }),
    defineField({
      name: 'enabled',
      title: 'Visible',
      type: 'boolean',
      description: 'Turn off to hide this item (and its submenu) without deleting it.',
      initialValue: true,
    }),
    defineField({
      name: 'openInNewTab',
      title: 'Open in new tab',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'children',
      title: 'Submenu items',
      type: 'array',
      description:
        'Add items here to turn this entry into a dropdown. Remove them all to make it a plain link again.',
      of: [defineArrayMember({ type: 'navItem' })],
      validation: (rule) =>
        rule.custom((children, context) =>
          children?.length && levelOfChildren(context.path) > MAX_NAV_DEPTH
            ? `Menus support up to ${MAX_NAV_DEPTH} levels.`
            : true,
        ),
    }),
  ],
  preview: {
    select: { label: 'label', href: 'href', enabled: 'enabled', children: 'children' },
    prepare: ({ label, href, enabled, children }) => {
      const count = Array.isArray(children) ? children.length : 0;
      return {
        title: `${label ?? 'Untitled'}${enabled === false ? ' (hidden)' : ''}`,
        subtitle: [href, count ? `${count} submenu item${count === 1 ? '' : 's'}` : null]
          .filter(Boolean)
          .join(' · '),
      };
    },
  },
});
