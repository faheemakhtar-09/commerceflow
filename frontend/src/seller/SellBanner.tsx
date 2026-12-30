import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { useLanguage } from '../i18n/language-context'
import { panelButtonStyles, panelStyles } from './panel-styles'
import { useVendor } from './use-vendor'

/** Invites visitors and customers to sell. Hidden for sellers and admins. */
export const SellBanner = () => {
  const { t } = useLanguage()
  const { vendor, isAdmin, isPending } = useVendor()

  if (isPending || isAdmin || vendor) return null

  return (
    <Container maxWidth="xl" component="section" sx={{ pt: 3, pb: { xs: 4, md: 6 } }}>
      <Box
        sx={[
          panelStyles,
          {
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 3,
            px: { xs: 3, md: 6 },
            py: { xs: 4, md: 5 },
          },
        ]}
      >
        <Box>
          <Typography variant="h2" sx={{ fontSize: { xs: '1.5rem', md: '2rem' } }}>
            {t('sellBannerTitle')}
          </Typography>
          <Typography sx={{ mt: 1 }}>{t('sellBannerText')}</Typography>
        </Box>
        <Button component={Link} to="/sell" size="large" sx={panelButtonStyles}>
          {t('startSelling')}
        </Button>
      </Box>
    </Container>
  )
}
