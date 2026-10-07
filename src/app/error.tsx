'use client';

import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useEffect } from 'react';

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
    <main
      role="alert"
      className="container-page flex flex-1 flex-col items-start justify-center gap-6 py-24"
    >
      <Typography variant="h2" component="h1">
        Something went wrong
      </Typography>
      <Typography className="max-w-prose text-muted">
        An unexpected error occurred. Please try again.
      </Typography>
      <Button onClick={reset} variant="contained">
        Try again
      </Button>
    </main>
  );
}
