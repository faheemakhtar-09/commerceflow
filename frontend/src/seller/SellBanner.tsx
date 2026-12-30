import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { useLanguage } from '../i18n/language-context'
import { useVendor } from './use-vendor'

/** Invites visitors and customers to sell. Hidden for sellers and admins. */
export const SellBanner = () => {
  const { t } = useLanguage()
  const { vendor, isAdmin, isPending } = useVendor()

  if (isPending || isAdmin || vendor) return null

  return (
    <Container maxWidth="xl" component="section" sx={{ pt: 3, pb: { xs: 4, md: 6 } }}>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2.5,
          px: { xs: 2.5, md: 5 },
          py: { xs: 3, md: 4 },
          borderRadius: '16px',
          bgcolor: 'background.section',
        }}
      >
        <div>
          <Typography variant="h2">{t('sellBannerTitle')}</Typography>
          <Typography sx={{ mt: 0.5, color: 'text.secondary' }}>
            {t('sellBannerText')}
          </Typography>
        </div>
        <Button component={Link} to="/sell" variant="outlined" size="large">
          {t('startSelling')}
        </Button>
      </Box>
    </Container>
  )
}
