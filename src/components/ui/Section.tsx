import type { ComponentPropsWithoutRef } from 'react';

import { cn } from '@/utils/cn';

export type SectionTone = 'light' | 'dark' | 'stone' | 'accent';

/**
 * `light` / `dark` are MUI color-scheme classes: they re-scope every color
 * token (Tailwind and MUI) inside the section.
 */
const toneClasses: Record<SectionTone, string> = {
  light: 'light bg-background text-foreground',
  dark: 'dark bg-background text-foreground',
  stone: 'light text-foreground',
  accent: 'light bg-accent text-ink',
};

type SectionProps = ComponentPropsWithoutRef<'section'> & {
  tone?: SectionTone;
};

/**
 * Page section with a color tone. The header reads `data-header-tone` to
 * invert itself over dark sections.
 */
export function Section({ tone = 'light', className, ...props }: SectionProps) {
  return (
    <section
      data-header-tone={tone === 'dark' ? 'dark' : 'light'}
      className={cn('relative', toneClasses[tone], className)}
      {...props}
    />
  );
}
