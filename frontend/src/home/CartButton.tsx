import AddIcon from '@mui/icons-material/Add'
import AddToCartIcon from '@mui/icons-material/AddShoppingCart'
import RemoveIcon from '@mui/icons-material/Remove'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import { useRef } from 'react'
import { useLanguage } from '../i18n/language-context'
import { useCart } from '../layouts/use-cart'

const buttonStyles = {
  width: 44,
  height: 44,
  '&:hover': { bgcolor: 'primary.dark' },
  '&:focus-visible': { outline: '2px solid', outlineOffset: -5 },
}

interface CartButtonProps {
  productId: string
  productName: string
}

/** A round cart button. After adding, it grows into "- 1 +". */
export const CartButton = ({ productId, productName }: CartButtonProps) => {
  const { t } = useLanguage()
  const { quantities, setQuantity } = useCart()
  const addButton = useRef<HTMLButtonElement>(null)
  const quantity = quantities[productId] ?? 0

  const removeOne = () => {
    setQuantity(productId, quantity - 1)
    // The remove button disappears, so keyboard users continue at the other one.
    if (quantity === 1) addButton.current?.focus()
  }

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        borderRadius: '22px',
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        boxShadow: '0 2px 8px rgb(0 0 0 / 0.18)',
      }}
    >
      {quantity > 0 && (
        <>
          <IconButton
            color="inherit"
            aria-label={`${t('removeOne')}: ${productName}`}
            onClick={removeOne}
            sx={buttonStyles}
          >
            <RemoveIcon fontSize="small" />
          </IconButton>
          <Box
            component="span"
            aria-live="polite"
            sx={{ minWidth: 20, fontWeight: 600, textAlign: 'center' }}
          >
            {quantity}
          </Box>
        </>
      )}
      <IconButton
        ref={addButton}
        color="inherit"
        aria-label={`${t('addToCart')}: ${productName}`}
        onClick={() => setQuantity(productId, quantity + 1)}
        sx={buttonStyles}
      >
        {quantity ? <AddIcon fontSize="small" /> : <AddToCartIcon fontSize="small" />}
      </IconButton>
    </Box>
  )
}
