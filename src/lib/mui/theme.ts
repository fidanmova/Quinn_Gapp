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
  ...Array<string>(22).fill(shadows.md),
] as Shadows;

const label = {
  fontFamily: fontFamily.sans,
  fontSize: '0.875rem',
  fontWeight: 700,
  lineHeight: 1.5,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
} as const;

export const theme = createTheme({
  cssVariables: {
    // `.light` / `.dark` classes scope a color scheme to any subtree (see `Section`);
    // matches Tailwind's `dark:` variant in globals.css.
    colorSchemeSelector: 'class',
  },
  colorSchemes: {
    light: { palette: palette.light },
    dark: { palette: palette.dark },
  },
  breakpoints: { values: breakpoints },
  spacing: spacingUnit,
  shape: { borderRadius: radius.none },
  shadows: elevation,
  typography: {
    fontFamily: fontFamily.sans,
    h1: {
      fontFamily: fontFamily.serif,
      fontSize: 'clamp(2.5rem, 1.6rem + 3vw, 4.25rem)',
      fontWeight: 600,
      lineHeight: 1,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: fontFamily.serif,
      fontSize: 'clamp(2.25rem, 1.6rem + 2.2vw, 3.5rem)',
      fontWeight: 600,
      lineHeight: 1,
      letterSpacing: '-0.015em',
    },
    h3: {
      fontFamily: fontFamily.serif,
      fontSize: 'clamp(1.5rem, 1.25rem + 0.9vw, 2.125rem)',
      fontWeight: 400,
      lineHeight: 1.08,
    },
    h4: { fontFamily: fontFamily.serif, fontSize: '1.5rem', fontWeight: 500, lineHeight: 1.15 },
    h5: { fontFamily: fontFamily.serif, fontSize: '1.25rem', fontWeight: 500, lineHeight: 1.2 },
    h6: { fontFamily: fontFamily.serif, fontSize: '1.0625rem', fontWeight: 500, lineHeight: 1.3 },
    subtitle1: { fontSize: '1.125rem', lineHeight: 1.55 },
    body1: { fontSize: '1rem', lineHeight: 1.55 },
    body2: { fontSize: '0.875rem', lineHeight: 1.5 },
    button: label,
    overline: label,
  },
  components: {
    MuiButtonBase: {
      // Any Button/IconButton/MenuItem with `href` navigates client-side via next/link,
      // so Server Components can write `<Button href="/x">` without passing `component`.
      defaultProps: { disableRipple: true, LinkComponent: NextLink },
    },
    MuiButton: {
      defaultProps: { disableElevation: true, variant: 'outlined' },
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: radius.none,
          padding: '11px 24px',
          minHeight: 48,
          transition: theme.transitions.create(['background-color', 'border-color', 'color']),
          '&.Mui-focusVisible': {
            outline: `2px solid ${theme.vars.palette.secondary.main}`,
            outlineOffset: 3,
          },
        }),
        outlined: ({ theme }) => ({
          borderColor: theme.vars.palette.secondary.main,
          color: theme.vars.palette.text.primary,
          '&:hover': {
            backgroundColor: theme.vars.palette.secondary.main,
            borderColor: theme.vars.palette.secondary.main,
            color: theme.vars.palette.secondary.contrastText,
          },
        }),
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: ({ theme }) => ({ color: theme.vars.palette.text.secondary }),
      },
    },
    MuiInput: {
      styleOverrides: {
        underline: ({ theme }) => ({
          '&::before': { borderBottomColor: theme.vars.palette.text.primary },
          '&::after': { borderBottomColor: theme.vars.palette.secondary.main },
        }),
      },
    },
  },
});
