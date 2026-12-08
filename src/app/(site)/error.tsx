'use client';

import { useEffect } from 'react';

import { Cta } from '@/components/ui/Cta';
import { Section } from '@/components/ui/Section';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Section tone="light" role="alert" className="flex min-h-[70vh] items-center pt-32 pb-24">
      <div className="container-page">
        <p className="mb-5 text-label text-muted">Error</p>
        <h1 className="font-serif text-headline-lg font-semibold">Something went wrong.</h1>
        <p className="mt-6 max-w-prose text-lead text-muted">
          An unexpected error occurred. Please try again.
        </p>
        <Cta onClick={reset} className="mt-10">
          Try again
        </Cta>
      </div>
    </Section>
  );
}
