import Box from '@mui/material/Box'
import { alpha, ThemeProvider } from '@mui/material/styles'
import { Outlet } from 'react-router'
import { createAuthTheme } from '../theme/create-auth-theme'

/** The part inside the store layout for the pages about becoming a seller. */
export const SellerLayout = () => (
  <ThemeProvider theme={createAuthTheme}>
    <Box
      sx={(theme) => ({
        minHeight: '70vh',
        px: { xs: 1.5, sm: 3 },
        py: { xs: 2, md: 4 },
        background: `
          radial-gradient(circle at 5% 0%, ${alpha(theme.palette.primary.main, 0.16)}, transparent 40%),
          ${theme.palette.background.section}`,
      })}
    >
      <Outlet />
    </Box>
  </ThemeProvider>
)
