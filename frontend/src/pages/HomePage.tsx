import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { CATEGORIES, SALE } from '../config/menu'
import { useLanguage } from '../i18n/language-context'

export const HomePage = () => {
  const { t } = useLanguage()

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
          <Button component={Link} to={SALE.path} variant="contained" size="large">
            {t('shopSale')}
          </Button>
        </Container>
      </Box>

      <Container maxWidth="xl" component="section" sx={{ py: { xs: 4, md: 6 } }}>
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
          {CATEGORIES.map(({ label, path }) => (
            <Button
              key={path}
              component={Link}
              to={path}
              variant="outlined"
              sx={{
                minHeight: 88,
                borderColor: 'divider',
                color: 'text.primary',
                fontSize: '1.05rem',
                textAlign: 'center',
                '&:hover': { borderColor: 'primary.main' },
              }}
            >
              {t(label)}
            </Button>
          ))}
        </Box>
      </Container>
    </>
  )
}
