/**
 * Public Sanity configuration, safe for both server and browser bundles.
 * Server-only secrets (tokens) are read in `lib/live.ts`, never here.
 */

export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-10-01';

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export const projectId = assertValue(
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  'Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID',
);

/** Route the embedded Studio is mounted on (`src/app/studio/[[...tool]]`). */
export const studioBasePath = '/studio';

function assertValue<T>(value: T | undefined, errorMessage: string): T {
  if (value === undefined || value === '') {
    throw new Error(`${errorMessage}. Copy .env.example to .env.local and fill it in.`);
  }
  return value;
}
