import Box from '@mui/material/Box'
import { useState } from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import { useCurrentUser } from '../auth/use-auth'
import { StoreFooter } from '../components/StoreFooter'
import { StoreHeader } from '../components/StoreHeader'
import { showSuccess } from '../toast/show-toast'
import type { Cart } from './use-cart'

/** Layout for the pages that visitors and customers see. */
export const StoreLayout = () => {
  const { user } = useCurrentUser()
  // Kept in the page until there is a cart API.
  const [quantities, setQuantities] = useState<Cart['quantities']>({})
  const cartCount = Object.values(quantities).reduce((sum, count) => sum + count, 0)
  const cart: Cart = {
    quantities,
    setQuantity: (productId, quantity) => {
      setQuantities((current) => ({ ...current, [productId]: quantity }))
      if (quantity === 1 && !quantities[productId]) showSuccess('addedToCart')
    },
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
      <StoreHeader user={user} bagCount={cartCount} />
      <Box component="main" sx={{ flex: 1 }}>
        <Outlet context={cart} />
      </Box>
      <StoreFooter />
      <ScrollRestoration />
    </Box>
  )
}
