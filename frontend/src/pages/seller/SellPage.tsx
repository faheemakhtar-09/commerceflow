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

const columns = {
  display: 'grid',
  gridTemplateColumns: { md: 'repeat(3, 1fr)' },
  gap: { xs: 3, md: 5 },
} as const

const sectionTitle = { mt: { xs: 6, md: 9 }, mb: 3 }

/** Explains selling on the site. Everyone can open it. */
export const SellPage = () => {
  const { t } = useLanguage()
  const { vendor, isAdmin, isPending } = useVendor()

  return (
    <>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { md: '1fr 1fr' },
          alignItems: 'center',
          gap: { xs: 4, md: 8 },
        }}
      >
        <div>
          <Typography
            variant="h1"
            sx={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              lineHeight: 1.2,
              textWrap: 'balance',
            }}
          >
            {t('sellTitle')}
          </Typography>
          <Typography sx={{ mt: 2, color: 'text.secondary', fontSize: '1.125rem' }}>
            {t('sellText')}
          </Typography>
          {!isAdmin && !isPending && (
            <Button
              component={Link}
              to={vendor ? '/sell/status' : '/sell/apply'}
              variant="contained"
              size="large"
              sx={{ mt: 3.5 }}
            >
              {t(vendor ? 'seeApplication' : 'startSelling')}
            </Button>
          )}
        </div>
        {/* Decorative, so screen readers skip the pictures. */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(4, 1fr)', md: '1fr 1fr' },
            gap: { xs: 1, md: 2 },
            '& img': {
              display: 'block',
              width: '100%',
              height: 'auto',
              aspectRatio: { xs: '1', md: '4 / 3' },
              boxSizing: 'border-box',
              objectFit: 'cover',
              objectPosition: 'top',
              border: 1,
              borderColor: 'divider',
              borderRadius: '16px',
            },
          }}
        >
          {[bagImage, mixerImage, phoneImage, kurtaImage].map((src) => (
            <img key={src} src={src} alt="" width={377} height={377} />
          ))}
        </Box>
      </Box>

      <Typography variant="h2" sx={sectionTitle}>
        {t('sellWhy')}
      </Typography>
      <Box sx={columns}>
        {BENEFITS.map(({ Icon, title, text }) => (
          <div key={title}>
            <Icon color="primary" />
            <Typography component="h3" sx={{ mt: 1, fontWeight: 600 }}>
              {t(title)}
            </Typography>
            <Typography sx={{ mt: 0.5, color: 'text.secondary' }}>{t(text)}</Typography>
          </div>
        ))}
      </Box>

      <Typography variant="h2" sx={sectionTitle}>
        {t('sellHow')}
      </Typography>
      <Box component="ol" sx={{ ...columns, m: 0, p: 0, listStyle: 'none' }}>
        {HOW_IT_WORKS.map(({ title, text }, index) => (
          <Box component="li" key={title} sx={{ pt: 2, borderTop: 1, borderColor: 'divider' }}>
            <Typography component="h3" sx={{ fontWeight: 600 }}>
              <Box component="span" sx={{ mr: 1, color: 'primary.main' }}>
                {index + 1}
              </Box>
              {t(title)}
            </Typography>
            <Typography sx={{ mt: 0.5, color: 'text.secondary' }}>{t(text)}</Typography>
          </Box>
        ))}
      </Box>

      <Typography variant="h2" sx={sectionTitle}>
        {t('sellNeed')}
      </Typography>
      <Box
        component="ul"
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          flexWrap: 'wrap',
          columnGap: 5,
          rowGap: 2,
          m: 0,
          p: 0,
          listStyle: 'none',
        }}
      >
        {NEEDED.map(({ Icon, label }) => (
          <Box component="li" key={label} sx={{ display: 'flex', gap: 1.25 }}>
            <Icon color="primary" />
            {t(label)}
          </Box>
        ))}
      </Box>
    </>
  )
}
