'use client';

import TextField from '@mui/material/TextField';
import { useActionState } from 'react';

import { Cta } from '@/components/ui/Cta';
import { subscribeToNewsletter } from '@/lib/actions/newsletter';
import type { NewsletterState } from '@/types/forms';

const initialState: NewsletterState = { status: 'idle' };

export function NewsletterForm() {
  const [state, formAction, pending] = useActionState(subscribeToNewsletter, initialState);

  return (
    <form action={formAction} noValidate className="flex flex-col gap-6">
      <TextField
        name="email"
        type="email"
        label="Email address"
        variant="standard"
        autoComplete="email"
        required
        fullWidth
        error={state.status === 'error'}
        helperText={state.message}
        slotProps={{ formHelperText: { role: 'status', 'aria-live': 'polite' } }}
      />
      <div>
        <Cta type="submit" disabled={pending} aria-busy={pending}>
          {pending ? 'Signing up…' : 'Sign up'}
        </Cta>
      </div>
    </form>
  );
}
