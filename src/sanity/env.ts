/**
 * Public Sanity configuration, safe for both server and browser bundles.
 * Server-only secrets (tokens) are read in `lib/live.ts`, never here.
 *
 * Until `NEXT_PUBLIC_SANITY_PROJECT_ID` is set the site runs on placeholder
 * content (`src/content/placeholder`) and never contacts Sanity; the Studio
 * route shows setup instructions instead.
 */

export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-10-01';

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

const configuredProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || undefined;

export const isSanityConfigured = configuredProjectId !== undefined;

/**
 * Sanity clients validate the project ID at construction, so an inert,
 * syntactically valid value is used until one is configured. Every network
 * path is gated on `isSanityConfigured`, so it is never requested.
 */
export const projectId = configuredProjectId ?? 'not-configured';

/** Route the embedded Studio is mounted on (`src/app/studio/[[...tool]]`). */
export const studioBasePath = '/studio';
