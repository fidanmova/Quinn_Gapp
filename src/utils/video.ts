/**
 * Turns a YouTube or Vimeo page URL into its privacy-friendly embed URL.
 * Returns undefined for anything else.
 */
export function toEmbedUrl(url: string): string | undefined {
  let parsed: URL;
  try {
    parsed = new URL(url.trim());
  } catch {
    return undefined;
  }
  const host = parsed.hostname.replace(/^www\.|^m\./, '');

  if (host === 'youtu.be') return youtube(parsed.pathname.slice(1));
  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const fromPath = parsed.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{6,})/)?.[1];
    return youtube(parsed.searchParams.get('v') ?? fromPath);
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const id = parsed.pathname.match(/(?:^|\/)(\d{6,})(?:\/|$)/)?.[1];
    return id ? `https://player.vimeo.com/video/${id}?dnt=1` : undefined;
  }
  return undefined;
}

function youtube(id: string | null | undefined) {
  return id && /^[\w-]{6,}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : undefined;
}

export const isSupportedVideoUrl = (url: string) => toEmbedUrl(url) !== undefined;
