import { createTheme, type Theme } from '@mui/material/styles'
import { createAuthTheme } from './create-auth-theme'

/** The style of the login pages, with headings that suit a page with more on it. */
export const createSellerTheme = (site: Theme) =>
  createTheme(createAuthTheme(site), {
    shape: { borderRadius: 10 },
    typography: {
      h1: {
        fontSize: 'clamp(1.75rem, 3vw, 2.25rem)',
        fontWeight: 600,
        letterSpacing: '-0.02em',
      },
      h2: { fontSize: '1.375rem', fontWeight: 600 },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          sizeLarge: { minHeight: 48, padding: '10px 28px', fontSize: '1rem' },
        },
      },
    },
  })
