import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import type { Metadata, Viewport } from 'next';
import { Archivo, Barlow, Newsreader } from 'next/font/google';

import { brand } from '@/config/design-tokens';
import { siteConfig } from '@/config/site';
import { getSiteSettings } from '@/lib/content/settings';
import { isSanityConfigured } from '@/sanity/env';
import { SanityLive } from '@/sanity/lib/live';

import './globals.css';

/** Body, labels and navigation. */
const barlow = Barlow({
  variable: '--font-barlow',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

/** Headlines, titles, quotes and numerals (optical sizing on). */
const newsreader = Newsreader({
  variable: '--font-newsreader',
  subsets: ['latin'],
  axes: ['opsz'],
  display: 'swap',
});

/** Hero display face, used condensed (`wdth` 62). */
const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: settings.name, template: `%s · ${settings.name}` },
    description: settings.description,
    openGraph: { siteName: settings.name, type: 'website' },
  };
}

export const viewport: Viewport = {
  themeColor: brand.paper,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // `suppressHydrationWarning`: InitColorSchemeScript sets the color-scheme class before hydration.
    <html
      lang="en"
      className={`${barlow.variable} ${newsreader.variable} ${archivo.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col">
        {/* Light is the site default; sections set their own tone (see `Section`). */}
        <InitColorSchemeScript attribute="class" defaultMode="light" />
        {/* Site providers (MUI, Motion) live in SiteShell so the Studio, which ships its own, stays isolated. */}
        {children}
        {isSanityConfigured && <SanityLive includeDrafts={false} />}
      </body>
    </html>
  );
}
