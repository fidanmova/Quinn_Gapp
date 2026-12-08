import 'server-only';

import { cacheLife } from 'next/cache';

/**
 * Today's date (UTC, YYYY-MM-DD) for date-derived content such as exhibition
 * status. Cached for a day so pages stay prerenderable under Cache Components
 * while statuses still roll over daily.
 */
export async function getToday(): Promise<string> {
  'use cache';
  cacheLife('days');
  return new Date().toISOString().slice(0, 10);
}
