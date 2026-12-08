/**
 * Embedded Sanity Studio at /studio. All routes under it are handled
 * client-side by the Studio. Configuration lives in /sanity.config.ts.
 */
import { NextStudio } from 'next-sanity/studio';

import { isSanityConfigured } from '@/sanity/env';

import config from '../../../../sanity.config';

export { metadata, viewport } from 'next-sanity/studio';

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <main className="container-page flex min-h-dvh flex-col justify-center gap-4 py-24">
        <p className="text-label text-muted">Sanity Studio</p>
        <h1 className="font-serif text-headline font-semibold">Connect a Sanity project.</h1>
        <p className="max-w-prose text-muted">
          Copy <code>.env.example</code> to <code>.env.local</code>, set{' '}
          <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code>, and restart the dev server. Until then the
          site renders placeholder content.
        </p>
      </main>
    );
  }

  return <NextStudio config={config} />;
}
