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

/**
 * Figma prototype played in the page. Sized to the viewport height so the
 * whole prototype fits on screen at any width; Figma scales it to fit.
 */
export function FigmaEmbed({ src, title, loading = 'lazy', className }: FigmaEmbedProps) {
  return (
    <div
      className={cn(
        'relative h-[70svh] min-h-[26rem] overflow-hidden border border-divider bg-surface',
        className,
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
  );
}
