import 'server-only';

import { placeholderSiteSettings } from '@/content/placeholder';
import { isSanityConfigured } from '@/sanity/env';
import { cachedSanity } from '@/sanity/lib/live';
import { SITE_SETTINGS_QUERY } from '@/sanity/queries';
import type { ContactLine, SiteSettings, SocialPlatform } from '@/types/content';

import { compact, toLink, toLinks } from './map';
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
  const details = data.contactDetails;
  const contact = compact(
    details?.lines?.map(({ _key, text }) => {
      const line = text?.trim();
      return line ? { id: _key, parts: linkifyContact(line) } : undefined;
    }),
  );
  // The message button writes to the chosen email, else the first email in the contact lines.
  const messageEmail =
    details?.messageEmail?.trim() ||
    contact
      .flatMap((line) => line.parts)
      .find((part) => part.href?.startsWith('mailto:'))
      ?.href?.slice('mailto:'.length);

  return {
    name: data.name || fallback.name,
    description: data.description || fallback.description,
    navigation: navigation.length ? navigation : fallback.navigation,
    primaryCta: toLink(data.primaryCta),
    footerNavigation: footerNavigation.length ? footerNavigation : fallback.footerNavigation,
    socialLinks: SOCIAL_PLATFORMS.flatMap((platform) => {
      const url = data.social?.[platform]?.trim();
      return url ? [{ platform, url }] : [];
    }),
    contact,
    footerStatement: data.footerStatement ?? fallback.footerStatement,
    message: {
      heading: details?.messageHeading?.trim() || fallback.message.heading,
      text: details?.messageText?.trim() || fallback.message.text,
      button: details?.messageButton?.trim() || fallback.message.button,
      href: messageEmail
        ? `mailto:${messageEmail}${details?.messageSubject ? `?subject=${encodeURIComponent(details.messageSubject)}` : ''}`
        : undefined,
    },
  };
}

/** Footer order of the social links. */
const SOCIAL_PLATFORMS: SocialPlatform[] = ['instagram', 'vimeo', 'linkedin', 'x', 'facebook'];

/** Emails, web addresses and phone numbers (7+ digits) anywhere in a line. */
const CONTACT_LINK =
  /([^\s@<>()]+@[^\s@<>()]+\.[a-z]{2,})|((?:https?:\/\/|www\.)[^\s<>]+[^\s<>.,;:!?)])|(\+?\d[\d\s()./-]{5,}\d)/gi;

/** 7+ digits, and not a year range such as "2021-2024". */
const isPhoneNumber = (text: string) =>
  text.replace(/\D/g, '').length >= 7 && !/^\d{4}\s*[-–]\s*\d{4}$/.test(text.trim());

/** Splits a contact line into text and clickable parts (mailto:, tel:, https:). */
function linkifyContact(line: string): ContactLine['parts'] {
  const parts: ContactLine['parts'] = [];
  let last = 0;
  for (const match of line.matchAll(CONTACT_LINK)) {
    const [text, email, url, phone] = match;
    const href = email
      ? `mailto:${email}`
      : url
        ? url.startsWith('www.')
          ? `https://${url}`
          : url
        : phone && isPhoneNumber(phone)
          ? `tel:${phone.replace(/[^+\d]/g, '')}`
          : undefined;
    if (!href) continue;
    if (match.index > last) parts.push({ text: line.slice(last, match.index) });
    parts.push({ text, href });
    last = match.index + text.length;
  }
  if (last < line.length) parts.push({ text: line.slice(last) });
  return parts;
}
