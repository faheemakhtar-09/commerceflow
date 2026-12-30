import Box from '@mui/material/Box'
import { ThemeProvider } from '@mui/material/styles'
import { Outlet } from 'react-router'
import { PAGE_WIDTH } from '../seller/styles'
import { createSellerTheme } from '../theme/create-seller-theme'

/** The part inside the store layout for the pages about becoming a seller. */
export const SellerLayout = () => (
  <ThemeProvider theme={createSellerTheme}>
    <Box
      sx={{
        boxSizing: 'content-box',
        maxWidth: PAGE_WIDTH,
        minHeight: '60vh',
        mx: 'auto',
        px: { xs: 2, sm: 3 },
        py: { xs: 3, md: 6 },
      }}
    >
      <Outlet />
    </Box>
  </ThemeProvider>
)
