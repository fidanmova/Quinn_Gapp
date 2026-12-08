import type { ReactNode } from 'react';

import { getSiteSettings } from '@/lib/content/settings';
import { AppProviders } from '@/providers/AppProviders';

import { Footer } from './Footer';
import { Header } from './Header';

/**
 * Providers, header, main landmark and footer around site pages. The Studio
 * route is deliberately outside it: Sanity uses full `motion` components,
 * which our `LazyMotion strict` provider rejects.
 */
export async function SiteShell({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <AppProviders>
      <Header
        siteName={settings.name}
        navigation={settings.navigation}
        primaryCta={settings.primaryCta}
      />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer settings={settings} />
    </AppProviders>
  );
}
