/**
 * Site constants that are not managed in the CMS. Name, description,
 * navigation and contact details live in Sanity (`siteSettings`).
 */
export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
} as const;
