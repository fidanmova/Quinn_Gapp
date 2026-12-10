import { ShareIcon } from '@sanity/icons/Share';
import { defineField, defineType } from 'sanity';

const profileField = (name: string, title: string, example: string) =>
  defineField({
    name,
    title,
    type: 'url',
    description: `Optional — leave empty to hide the icon. E.g. ${example}`,
    validation: (rule) => rule.uri({ scheme: ['https'] }),
  });

/** Singleton: social profiles, shown as icons in the site footer. Empty ones are hidden. */
export const socialMedia = defineType({
  name: 'socialMedia',
  title: 'Social media',
  type: 'document',
  icon: ShareIcon,
  fields: [
    profileField('instagram', 'Instagram', 'https://www.instagram.com/yourname'),
    profileField('vimeo', 'Vimeo', 'https://vimeo.com/yourname'),
    profileField('linkedin', 'LinkedIn', 'https://www.linkedin.com/in/yourname'),
    profileField('x', 'X (Twitter)', 'https://x.com/yourname'),
    profileField('facebook', 'Facebook', 'https://www.facebook.com/yourname'),
  ],
  preview: { prepare: () => ({ title: 'Social media' }) },
});
