import 'server-only';

import { placeholderSiteSettings } from '@/content/placeholder';
import { isSanityConfigured } from '@/sanity/env';
import { cachedSanity } from '@/sanity/lib/live';
import { SITE_SETTINGS_QUERY } from '@/sanity/queries';
import type { SiteSettings } from '@/types/content';

import { toLink, toLinks } from './map';
import { toNavigationTree } from './navigation';

/**
 * Global site settings: Sanity first, placeholder content for any field that
 * is still empty (delete the fallbacks once everything is in Sanity).
 */
export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isSanityConfigured) return placeholderSiteSettings;

  const { data } = await cachedSanity({
    query: SITE_SETTINGS_QUERY,
    perspective: 'published',
    stega: false,
  });
  if (!data) return placeholderSiteSettings;

  // Each field falls back to placeholder content until it is filled in Sanity.
  const fallback = placeholderSiteSettings;
  const navigation = toNavigationTree(data.navigation);
  const footerNavigation = toLinks(data.footerNavigation);
  const legalLinks = toLinks(data.legalLinks);

  return {
    name: data.name || fallback.name,
    description: data.description || fallback.description,
    navigation: navigation.length ? navigation : fallback.navigation,
    primaryCta: toLink(data.primaryCta),
    footerNavigation: footerNavigation.length ? footerNavigation : fallback.footerNavigation,
    legalLinks: legalLinks.length ? legalLinks : fallback.legalLinks,
    socialLinks: data.socialLinks?.length ? data.socialLinks : fallback.socialLinks,
    contact: data.contact
      ? {
          email: data.contact.email,
          phone: data.contact.phone ?? undefined,
          address: data.contact.address ?? undefined,
        }
      : fallback.contact,
    footerStatement: data.footerStatement ?? fallback.footerStatement,
    newsletter: data.newsletter
      ? {
          heading: data.newsletter.heading ?? undefined,
          text: data.newsletter.text ?? undefined,
        }
      : fallback.newsletter,
  };
}
