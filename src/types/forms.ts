export type NewsletterState = {
  status: 'idle' | 'success' | 'error';
  message?: string;
};
