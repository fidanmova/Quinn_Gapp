/** Site-wide constants not managed in the CMS. */
export const siteConfig = {
  name: 'Quinn',
  description: 'Quinn',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
} as const;
