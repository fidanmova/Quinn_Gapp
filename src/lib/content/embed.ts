import 'server-only';

import { cacheLife } from 'next/cache';

import type { EmbeddedLink } from '@/types/content';
import { toFigmaEmbedUrl } from '@/utils/figma';
import { toEmbedUrl } from '@/utils/video';

/**
 * Decides how a pasted link is shown on the site: YouTube/Vimeo/Figma links
 * play in their own player; other pages are framed only if the site allows it
 * (no X-Frame-Options, no restrictive CSP `frame-ancestors`). Pages that refuse
 * the check fall back to their site's home page policy. Blocked or unknown
 * pages become a card that opens the page. Checked
 * server-side, cached for a day.
 */
export async function toEmbeddedLink(url: string): Promise<EmbeddedLink> {
  'use cache';
  cacheLife('days');

  let parsed: URL;
  try {
    parsed = new URL(url.trim());
  } catch {
    return { url, host: url };
  }
  const host = parsed.hostname.replace(/^www\./, '');

  const player = toEmbedUrl(url) ?? toFigmaEmbedUrl(url);
  if (player) return { url, host, embedUrl: player, kind: 'player' };

  // Only https pages can be framed on an https site.
  if (parsed.protocol !== 'https:') return { url, host };

  const page = await framingPolicy(parsed);
  if (page.policy === 'allowed')
    return { url, host, title: page.title, embedUrl: url, kind: 'page' };
  if (page.policy === 'blocked') return { url, host, title: page.title };

  // The page refused the check (e.g. 403 to automated requests): the site's own
  // policy usually applies site-wide, so ask its home page.
  const site = await framingPolicy(new URL('/', parsed));
  if (site.policy === 'allowed')
    return { url, host, title: page.title, embedUrl: url, kind: 'page' };
  // Blocked, or still unknown (e.g. The Guardian refuses automated checks): a card,
  // since a framed page that refuses shows only a browser error.
  return { url, host, title: page.title };
}

type FramingCheck = { policy: 'allowed' | 'blocked' | 'unknown'; title?: string };

/** Reads a page's framing headers (X-Frame-Options, CSP `frame-ancestors`) and its title. */
async function framingPolicy(url: URL): Promise<FramingCheck> {
  try {
    const response = await fetch(url, {
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; LinkPreview/1.0)' },
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return { policy: 'unknown' };

    const frameOptions = response.headers.get('x-frame-options')?.toLowerCase();
    const frameAncestors = response.headers
      .get('content-security-policy')
      ?.match(/frame-ancestors([^;]*)/i)?.[1]
      ?.trim()
      .split(/\s+/);
    const blocked =
      (frameOptions !== undefined && frameOptions !== 'allowall') ||
      (frameAncestors !== undefined && !frameAncestors.includes('*'));
    return { policy: blocked ? 'blocked' : 'allowed', title: pageTitle(await response.text()) };
  } catch {
    return { policy: 'unknown' };
  }
}

/** `og:title`, else `<title>`, for the card when a page can't be framed. */
function pageTitle(html: string): string | undefined {
  const raw =
    html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)?.[1] ??
    html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1];
  return raw
    ?.replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}
