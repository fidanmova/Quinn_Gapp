'use client';

import { useRef, useSyncExternalStore } from 'react';

import { cn } from '@/utils/cn';

type FigmaEmbedProps = {
  /** Figma embed URL (see `toFigmaEmbedUrl`). */
  src: string;
  /** Accessible name of the frame, e.g. "HAVEN — interactive prototype". */
  title: string;
  /** `eager` when the embed is in view on arrival (product page). */
  loading?: 'lazy' | 'eager';
  className?: string;
};

const noopSubscribe = () => () => {};

const subscribeFullscreen = (onChange: () => void) => {
  document.addEventListener('fullscreenchange', onChange);
  return () => document.removeEventListener('fullscreenchange', onChange);
};

/**
 * Figma prototype played in the page, as large as the screen allows: full
 * page width and the screen height below the header. A "Fullscreen" button
 * (where the browser supports it) shows it edge to edge, e.g. for desktop
 * designs; Esc returns. Figma scales the prototype to fit either way.
 */
export function FigmaEmbed({ src, title, loading = 'lazy', className }: FigmaEmbedProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const canFullscreen = useSyncExternalStore(
    noopSubscribe,
    () => document.fullscreenEnabled,
    () => false,
  );
  const isFullscreen = useSyncExternalStore(
    subscribeFullscreen,
    () => document.fullscreenElement !== null && document.fullscreenElement === frameRef.current,
    () => false,
  );

  const toggleFullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void frameRef.current?.requestFullscreen();
  };

  return (
    <div className={className}>
      <div
        ref={frameRef}
        className={cn(
          'relative overflow-hidden border border-divider bg-surface',
          // Screen height minus the fixed header (h-16 / md:h-24) and a little air below.
          !isFullscreen && 'h-[calc(100svh-6rem)] min-h-[26rem] md:h-[calc(100svh-8rem)]',
        )}
      >
        <iframe
          src={src}
          title={title}
          loading={loading}
          allow="fullscreen; clipboard-write"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
      {canFullscreen && (
        <button
          type="button"
          onClick={toggleFullscreen}
          className="mt-4 inline-flex min-h-11 items-center text-label text-foreground underline-offset-[6px] hover:underline"
        >
          {isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
        </button>
      )}
    </div>
  );
}
