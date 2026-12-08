import type { ExhibitionStatus } from '../types/content';

/** Status from ISO dates; `today` is an ISO date (YYYY-MM-DD), so plain string comparison works. */
export function exhibitionStatus(
  startDate: string,
  endDate: string | undefined,
  today: string,
): ExhibitionStatus {
  if (startDate > today) return 'upcoming';
  if (endDate && endDate < today) return 'past';
  return 'current';
}

export const statusLabels: Record<ExhibitionStatus, string> = {
  current: 'Now on view',
  upcoming: 'Upcoming',
  past: 'Past exhibition',
};

const day = new Intl.DateTimeFormat('en-GB', { day: 'numeric', timeZone: 'UTC' });
const dayMonth = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
});
const full = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "12–28 Sep 2026", "12 Sep – 3 Nov 2026", "12 Dec 2026 – 3 Jan 2027", or "From 12 Sep 2026". */
export function formatDateRange(startDate: string, endDate?: string): string {
  const start = new Date(`${startDate}T00:00:00Z`);
  if (!endDate) return `From ${full.format(start)}`;
  const end = new Date(`${endDate}T00:00:00Z`);
  const sameYear = start.getUTCFullYear() === end.getUTCFullYear();
  const sameMonth = sameYear && start.getUTCMonth() === end.getUTCMonth();
  if (startDate === endDate) return full.format(start);
  if (sameMonth) return `${day.format(start)}–${full.format(end)}`;
  if (sameYear) return `${dayMonth.format(start)} – ${full.format(end)}`;
  return `${full.format(start)} – ${full.format(end)}`;
}
