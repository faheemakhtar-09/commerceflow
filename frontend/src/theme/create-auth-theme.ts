import { alpha, createTheme, type Theme } from '@mui/material/styles'

/** The site theme with softer, rounder fields and buttons for the login pages. */
export const createAuthTheme = (site: Theme) =>
  createTheme(site, {
    shape: { borderRadius: 14 },
    components: {
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: site.palette.background.section,
            transition: 'background-color 150ms, box-shadow 150ms',
            '& fieldset': { borderColor: site.palette.divider },
            '&.Mui-focused': {
              backgroundColor: site.palette.background.paper,
              boxShadow: `0 0 0 4px ${alpha(site.palette.primary.main, 0.16)}`,
            },
          },
        },
      },
      MuiButton: { styleOverrides: { root: { borderRadius: 999 } } },
    },
  })
