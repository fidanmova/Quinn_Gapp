'use server';

import type { NewsletterState } from '@/types/forms';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Newsletter sign-up. Validation is real; delivery is not connected yet —
 * integrate the chosen provider (Mailchimp, Buttondown, HubSpot…) where marked,
 * with its API key in a server-only environment variable.
 */
export async function subscribeToNewsletter(
  _previous: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const email = String(formData.get('email') ?? '').trim();
  if (!EMAIL_PATTERN.test(email)) {
    return { status: 'error', message: 'Enter a valid email address.' };
  }

  // TODO(newsletter): send `email` to the newsletter provider and return success.
  return {
    status: 'error',
    message: 'Newsletter sign-up isn’t connected yet. Please email us instead.',
  };
}
