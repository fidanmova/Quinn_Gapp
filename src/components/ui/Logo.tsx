import { cn } from '@/utils/cn';

/** Placeholder wordmark: condensed display type with an accent mark. Replace with the final logo SVG. */
export function Logo({ name, className }: { name: string; className?: string }) {
  return (
    <span className={cn('inline-flex items-start gap-1 font-display leading-none', className)}>
      <span
        className="text-[1.75rem] font-bold tracking-[0.01em] uppercase md:text-[2rem]"
        style={{ fontVariationSettings: "'wdth' 62" }}
      >
        {name}
      </span>
      <span aria-hidden="true" className="mt-1 size-2 bg-accent" />
    </span>
  );
}
