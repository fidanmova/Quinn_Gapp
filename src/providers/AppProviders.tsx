'use client';

import { ThemeProvider } from '@mui/material/styles';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import type { ReactNode } from 'react';

import { theme } from '@/lib/mui/theme';

/**
 * Client-side providers shared by the whole app.
 * - Emotion cache in the `mui` cascade layer so Tailwind utilities override MUI styles.
 * - MUI theme with light/dark color schemes via CSS variables.
 * - Motion: lazy-loaded DOM features (use `m.*` components) and reduced-motion respected globally.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <ThemeProvider theme={theme} defaultMode="system">
        <MotionConfig reducedMotion="user">
          <LazyMotion features={domAnimation} strict>
            {children}
          </LazyMotion>
        </MotionConfig>
      </ThemeProvider>
    </AppRouterCacheProvider>
  );
}
