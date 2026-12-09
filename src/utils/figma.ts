const FIGMA_HOSTS = new Set(['figma.com', 'www.figma.com', 'embed.figma.com']);
const FIGMA_PATH = /^\/(proto|design|file|board|slides|deck)\/([\w-]+)(\/[^/]*)?/;

/**
 * Turns a Figma share link (prototype or design file) into Figma's embed URL,
 * so the prototype plays inside the page. Whitespace is stripped, so links
 * pasted with line breaks still work. Returns undefined for anything else.
 *
 * The file must be shared as "Anyone with the link can view" for visitors to see it.
 */
export function toFigmaEmbedUrl(url: string): string | undefined {
  let parsed: URL;
  try {
    parsed = new URL(url.replace(/\s+/g, ''));
  } catch {
    return undefined;
  }
  if (!FIGMA_HOSTS.has(parsed.hostname)) return undefined;
  const match = parsed.pathname.match(FIGMA_PATH);
  if (!match) return undefined;
  const [, kind, key, name = ''] = match;

  const params = new URLSearchParams(parsed.searchParams);
  params.delete('t'); // per-share tracking token
  params.set('embed-host', 'share');
  return `https://embed.figma.com/${kind === 'file' ? 'design' : kind}/${key}${name}?${params}`;
}

export const isFigmaUrl = (url: string) => toFigmaEmbedUrl(url) !== undefined;
