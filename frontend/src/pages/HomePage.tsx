import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Skeleton from '@mui/material/Skeleton'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { useMenuCategories } from '../catalog/use-categories'
import { CategoryTile } from '../components/CategoryTile'
import { useLanguage } from '../i18n/language-context'
import { SellBanner } from '../seller/SellBanner'

export const HomePage = () => {
  const { t } = useLanguage()
  const { categories, isPending } = useMenuCategories()

  return (
    <>
      <Box sx={{ bgcolor: 'background.section', py: { xs: 5, md: 9 } }}>
        <Container maxWidth="xl">
          <Typography variant="h1" sx={{ maxWidth: '18em', textWrap: 'balance' }}>
            {t('heroTitle')}
          </Typography>
          <Typography
            sx={{ mt: 1.5, mb: 3, color: 'text.secondary', fontSize: '1.15rem' }}
          >
            {t('heroText')}
          </Typography>
          <Button component={Link} to="/sale" variant="contained" size="large">
            {t('shopSale')}
          </Button>
        </Container>
      </Box>

      {(isPending || categories.length > 0) && (
        <Container
          maxWidth="xl"
          component="section"
          sx={{ py: { xs: 4, md: 6 } }}
        >
          <Typography variant="h2" sx={{ mb: 2 }}>
            {t('shopByCategory')}
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gap: 2,
              gridTemplateColumns: {
                xs: 'repeat(2, 1fr)',
                sm: 'repeat(3, 1fr)',
                lg: 'repeat(6, 1fr)',
              },
            }}
          >
            {isPending &&
              [1, 2, 3, 4, 5, 6].map((tile) => (
                <Skeleton key={tile} variant="rounded" height={88} />
              ))}
            {categories.map((category) => (
              <CategoryTile key={category.id} {...category} />
            ))}
          </Box>
        </Container>
      )}

      <SellBanner />
    </>
  )
}
