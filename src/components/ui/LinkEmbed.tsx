import type { EmbeddedLink } from '@/types/content';
import { cn } from '@/utils/cn';

import { Cta } from './Cta';

/**
 * A pasted link shown on the page: framed when the site allows it (players in
 * a 16:9 frame, pages in a tall frame), otherwise a card that opens it in a
 * new tab. Either way an "Open" link sits below, so the page is always reachable.
 */
export function LinkEmbed({ link, title }: { link: EmbeddedLink; title: string }) {
  if (!link.embedUrl) {
    return (
      <div className="flex flex-col gap-6 border border-divider bg-surface p-6 md:flex-row md:items-end md:justify-between md:p-10">
        <div className="min-w-0">
          <p className="text-label text-muted">{link.host}</p>
          <p className="mt-3 font-serif text-title-sm text-balance">{link.title ?? link.url}</p>
        </div>
        <Cta href={link.url} className="shrink-0">
          Open
        </Cta>
      </div>
    );
  }

  return (
    <figure>
      <div
        className={cn(
          'relative overflow-hidden border border-divider bg-surface',
          link.kind === 'player' ? 'aspect-video' : 'h-[80svh] min-h-[28rem]',
        )}
      >
        <iframe
          src={link.embedUrl}
          title={link.title ?? title}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write"
          allowFullScreen
          // Framed third-party pages may run their own scripts, but never take over this page.
          sandbox={
            link.kind === 'page'
              ? 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-forms'
              : undefined
          }
          className="absolute inset-0 size-full"
        />
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <span className="text-label text-muted">{link.host}</span>
        <Cta href={link.url} variant="text">
          Open in new tab
        </Cta>
      </figcaption>
    </figure>
  );
}
