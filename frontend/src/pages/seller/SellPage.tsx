import PanIcon from '@mui/icons-material/BadgeOutlined'
import CustomersIcon from '@mui/icons-material/GroupsOutlined'
import LoginIcon from '@mui/icons-material/PersonOutlined'
import PhoneIcon from '@mui/icons-material/PhoneOutlined'
import AddressIcon from '@mui/icons-material/PlaceOutlined'
import GstIcon from '@mui/icons-material/ReceiptLongOutlined'
import ShopIcon from '@mui/icons-material/StorefrontOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import bagImage from '../../assets/auth/bag.webp'
import kurtaImage from '../../assets/auth/kurta.webp'
import mixerImage from '../../assets/auth/mixer.webp'
import phoneImage from '../../assets/auth/phone.webp'
import { useLanguage } from '../../i18n/language-context'
import {
  cardStyles,
  panelButtonStyles,
  panelStyles,
} from '../../seller/panel-styles'
import { useVendor } from '../../seller/use-vendor'

const BENEFITS = [
  { Icon: CustomersIcon, title: 'sellWhy1Title', text: 'sellWhy1Text' },
  { Icon: ShopIcon, title: 'sellWhy2Title', text: 'sellWhy2Text' },
  { Icon: LoginIcon, title: 'sellWhy3Title', text: 'sellWhy3Text' },
] as const

const HOW_IT_WORKS = [
  { title: 'sellHow1Title', text: 'sellHow1Text' },
  { title: 'sellHow2Title', text: 'sellHow2Text' },
  { title: 'sellHow3Title', text: 'sellHow3Text' },
] as const

const NEEDED = [
  { Icon: GstIcon, label: 'gstNumber' },
  { Icon: PanIcon, label: 'panNumber' },
  { Icon: AddressIcon, label: 'sellNeedAddress' },
  { Icon: PhoneIcon, label: 'sellNeedContact' },
] as const

const threeColumns = {
  display: 'grid',
  gridTemplateColumns: { md: 'repeat(3, 1fr)' },
  gap: 2,
} as const

const sectionTitle = { mt: { xs: 5, md: 7 }, mb: 2.5, fontSize: '1.75rem' }

const Pictures = () => (
  // Decorative, so screen readers skip the pictures.
  <Box
    sx={{
      position: 'absolute',
      top: -40,
      right: 40,
      display: { xs: 'none', md: 'grid' },
      gridTemplateColumns: 'repeat(2, 200px)',
      gap: 2.5,
      transform: 'rotate(-10deg)',
      '& img': {
        display: 'block',
        width: '100%',
        height: 'auto',
        borderRadius: '24px',
        boxShadow: '0 20px 40px rgb(0 0 0 / 0.3)',
      },
      '& img:nth-of-type(even)': { transform: 'translateY(44px)' },
    }}
  >
    {[bagImage, mixerImage, phoneImage, kurtaImage].map((src) => (
      <img key={src} src={src} alt="" width={377} height={377} />
    ))}
  </Box>
)

/** Explains selling on the site. Everyone can open it. */
export const SellPage = () => {
  const { t } = useLanguage()
  const { vendor, isAdmin, isPending } = useVendor()

  return (
    <Box sx={{ maxWidth: 1180, mx: 'auto', pb: 4 }}>
      <Box
        sx={[
          panelStyles,
          {
            display: 'flex',
            alignItems: 'center',
            minHeight: { xs: 340, md: 440 },
            px: { xs: 3, md: 7 },
            py: 5,
          },
        ]}
      >
        <Pictures />
        <Box sx={{ position: 'relative', maxWidth: { md: '52%' } }}>
          <Typography
            variant="h1"
            sx={{ letterSpacing: '-0.02em', textWrap: 'balance' }}
          >
            {t('sellTitle')}
          </Typography>
          <Typography sx={{ mt: 2, fontSize: '1.1rem' }}>{t('sellText')}</Typography>
          {!isAdmin && !isPending && (
            <Button
              component={Link}
              to={vendor ? '/sell/status' : '/sell/apply'}
              size="large"
              sx={[panelButtonStyles, { mt: 4 }]}
            >
              {t(vendor ? 'seeApplication' : 'startSelling')}
            </Button>
          )}
        </Box>
      </Box>

      <Typography variant="h2" sx={sectionTitle}>
        {t('sellWhy')}
      </Typography>
      <Box sx={threeColumns}>
        {BENEFITS.map(({ Icon, title, text }) => (
          <Box key={title} sx={cardStyles}>
            <Icon color="primary" fontSize="large" />
            <Typography component="h3" sx={{ mt: 1.5, fontSize: '1.15rem', fontWeight: 600 }}>
              {t(title)}
            </Typography>
            <Typography sx={{ mt: 0.5, color: 'text.secondary' }}>{t(text)}</Typography>
          </Box>
        ))}
      </Box>

      <Typography variant="h2" sx={sectionTitle}>
        {t('sellHow')}
      </Typography>
      <Box component="ol" sx={{ ...threeColumns, m: 0, p: 0, listStyle: 'none' }}>
        {HOW_IT_WORKS.map(({ title, text }, index) => (
          <Box component="li" key={title} sx={{ display: 'flex', gap: 2, py: 1 }}>
            <Box
              aria-hidden
              sx={{
                flexShrink: 0,
                display: 'grid',
                placeItems: 'center',
                width: 44,
                height: 44,
                borderRadius: '50%',
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                fontWeight: 700,
              }}
            >
              {index + 1}
            </Box>
            <Box>
              <Typography component="h3" sx={{ fontSize: '1.15rem', fontWeight: 600 }}>
                {t(title)}
              </Typography>
              <Typography sx={{ mt: 0.5, color: 'text.secondary' }}>{t(text)}</Typography>
            </Box>
          </Box>
        ))}
      </Box>

      <Typography variant="h2" sx={sectionTitle}>
        {t('sellNeed')}
      </Typography>
      <Box
        component="ul"
        sx={{
          ...cardStyles,
          display: 'grid',
          gridTemplateColumns: { sm: '1fr 1fr' },
          gap: 2.5,
          m: 0,
          listStyle: 'none',
        }}
      >
        {NEEDED.map(({ Icon, label }) => (
          <Box component="li" key={label} sx={{ display: 'flex', gap: 1.5 }}>
            <Icon color="primary" />
            {t(label)}
          </Box>
        ))}
      </Box>
    </Box>
  )
}
