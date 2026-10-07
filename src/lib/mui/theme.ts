import { createTheme, type Shadows } from '@mui/material/styles';
import NextLink from 'next/link';

import {
  breakpoints,
  fontFamily,
  palette,
  radius,
  shadows,
  spacingUnit,
} from '@/config/design-tokens';

const elevation = [
  'none',
  shadows.xs,
  shadows.sm,
  shadows.md,
  shadows.lg,
  ...Array<string>(20).fill(shadows.xl),
] as Shadows;

export const theme = createTheme({
  cssVariables: {
    // `.light` / `.dark` on <html>; matches Tailwind's `dark:` variant in globals.css.
    colorSchemeSelector: 'class',
  },
  colorSchemes: {
    light: { palette: palette.light },
    dark: { palette: palette.dark },
  },
  breakpoints: { values: breakpoints },
  spacing: spacingUnit,
  shape: { borderRadius: radius.md },
  shadows: elevation,
  typography: {
    fontFamily: fontFamily.sans,
    h1: {
      fontSize: 'clamp(2.5rem, 1.75rem + 3vw, 4.5rem)',
      fontWeight: 600,
      lineHeight: 1.05,
      letterSpacing: '-0.035em',
    },
    h2: {
      fontSize: 'clamp(2rem, 1.5rem + 2vw, 3.25rem)',
      fontWeight: 600,
      lineHeight: 1.1,
      letterSpacing: '-0.03em',
    },
    h3: {
      fontSize: 'clamp(1.5rem, 1.25rem + 1vw, 2.25rem)',
      fontWeight: 600,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    h4: { fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.015em' },
    h5: { fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.4 },
    h6: { fontSize: '1.0625rem', fontWeight: 600, lineHeight: 1.4 },
    subtitle1: { fontSize: '1.125rem', lineHeight: 1.6 },
    body1: { fontSize: '1rem', lineHeight: 1.65 },
    body2: { fontSize: '0.875rem', lineHeight: 1.6 },
    button: { textTransform: 'none', fontWeight: 500, letterSpacing: 0 },
    overline: { fontWeight: 600, letterSpacing: '0.12em' },
  },
  components: {
    MuiButtonBase: {
      // Any Button/IconButton/MenuItem with `href` navigates client-side via next/link,
      // so Server Components can write `<Button href="/x">` without passing `component`.
      defaultProps: { disableRipple: true, LinkComponent: NextLink },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: radius.md,
          transition: theme.transitions.create([
            'background-color',
            'border-color',
            'color',
            'box-shadow',
          ]),
          '&.Mui-focusVisible': {
            outline: `2px solid ${theme.vars.palette.secondary.main}`,
            outlineOffset: 2,
          },
        }),
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
    },
  },
});
