/**
 * Embedded Sanity Studio at /studio. All routes under it are handled
 * client-side by the Studio. Configuration lives in /sanity.config.ts.
 */
import { NextStudio } from 'next-sanity/studio';

import config from '../../../../sanity.config';

export { metadata, viewport } from 'next-sanity/studio';

export default function StudioPage() {
  return <NextStudio config={config} />;
}
