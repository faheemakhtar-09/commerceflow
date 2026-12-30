import Box from '@mui/material/Box'
import { Link } from 'react-router'
import { useLanguage } from '../i18n/language-context'
import { CartButton } from './CartButton'
import type { HomeProduct } from './dummy-data'
import { cutOut, PICTURE_COLOR, zoomOnHover } from './styles'

const rupees = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

interface ProductGridProps {
  products: HomeProduct[]
  /** Shows the discount on the picture instead of next to the price. */
  badge?: boolean
}

export const ProductGrid = ({ products, badge }: ProductGridProps) => {
  const { t, language } = useLanguage()

  return (
    <Box
      component="ul"
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, minmax(0, 1fr))',
          sm: 'repeat(3, minmax(0, 1fr))',
          lg: 'repeat(5, minmax(0, 1fr))',
        },
        gap: { xs: 1.25, sm: 2 },
        m: 0,
        p: 0,
        listStyle: 'none',
      }}
    >
      {products.map(({ id, name, image, price, oldPrice }) => {
        const discount = `${Math.round((1 - price / oldPrice) * 100)}% ${t('off')}`
        const productUrl = `/search?${new URLSearchParams({ q: name.en })}`
        return (
          <Box
            component="li"
            key={id}
            sx={{
              ...zoomOnHover,
              p: 1,
              border: 1,
              borderColor: 'divider',
              borderRadius: '16px',
              bgcolor: 'background.paper',
              transition: 'box-shadow 200ms',
              '&:hover': { boxShadow: '0 8px 24px rgb(0 0 0 / 0.1)' },
            }}
          >
            <Box sx={{ position: 'relative' }}>
              {/* The name below is the same link, so this one is skipped. */}
              <Box
                component={Link}
                to={productUrl}
                tabIndex={-1}
                aria-hidden
                sx={{
                  display: 'block',
                  overflow: 'hidden',
                  isolation: 'isolate',
                  aspectRatio: '1',
                  borderRadius: '10px',
                  bgcolor: PICTURE_COLOR,
                  '& img': { ...cutOut, display: 'block', width: '100%', height: 'auto' },
                }}
              >
                <img src={image} alt="" loading="lazy" />
              </Box>
              {badge && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 8,
                    left: 8,
                    px: 1,
                    py: 0.25,
                    borderRadius: '6px',
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                  }}
                >
                  {discount}
                </Box>
              )}
              <Box sx={{ position: 'absolute', right: 8, bottom: 8 }}>
                <CartButton productId={id} productName={name[language]} />
              </Box>
            </Box>
            <Box sx={{ px: 0.75, pt: 1.5, pb: 1 }}>
              <Box
                component={Link}
                to={productUrl}
                sx={{
                  color: 'text.primary',
                  fontSize: { xs: '0.875rem', sm: '0.95rem' },
                  fontWeight: 500,
                  textDecoration: 'none',
                  '&:hover': { textDecoration: 'underline' },
                }}
              >
                {name[language]}
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'baseline',
                  columnGap: 0.75,
                  mt: 0.5,
                  fontSize: '0.8125rem',
                }}
              >
                <Box component="span" sx={{ fontSize: '1.125rem', fontWeight: 700 }}>
                  {rupees.format(price)}
                </Box>
                <Box
                  component="del"
                  aria-label={`${t('oldPrice')} ${rupees.format(oldPrice)}`}
                  sx={{ color: 'text.secondary' }}
                >
                  {rupees.format(oldPrice)}
                </Box>
                {!badge && (
                  <Box component="span" sx={{ color: 'primary.main', fontWeight: 600 }}>
                    {discount}
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        )
      })}
    </Box>
  )
}
