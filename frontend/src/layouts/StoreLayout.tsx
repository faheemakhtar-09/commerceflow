import Box from '@mui/material/Box'
import { Outlet, ScrollRestoration } from 'react-router'
import { useCurrentUser } from '../auth/use-auth'
import { StoreFooter } from '../components/StoreFooter'
import { StoreHeader } from '../components/StoreHeader'

/** Layout for the pages that visitors and customers see. */
export const StoreLayout = () => {
  const { user } = useCurrentUser()

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      {/* The count is fixed until the bag is built. */}
      <StoreHeader user={user} bagCount={0} />
      <Box component="main" sx={{ flex: 1 }}>
        <Outlet />
      </Box>
      <StoreFooter />
      <ScrollRestoration />
    </Box>
  )
}
