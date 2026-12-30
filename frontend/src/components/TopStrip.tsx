import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import { Link } from 'react-router'
import { useLanguage } from '../i18n/language-context'
import { storeWidth } from '../layouts/store-width'
import { LanguageButton } from './LanguageButton'

const LINKS = [
  { label: 'trackOrder', to: '/track-order' },
  { label: 'sellWithUs', to: '/sell' },
  { label: 'help', to: '/contact' },
] as const

/** The thin row at the very top of the store. */
export const TopStrip = () => {
  const { t } = useLanguage()

  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider', color: 'text.secondary' }}>
      <Container
        maxWidth={false}
        sx={{
          ...storeWidth,
          display: 'flex',
          alignItems: 'center',
          justifyContent: { xs: 'space-between', md: 'flex-end' },
          gap: { xs: 1.5, md: 3 },
          fontSize: '0.8125rem',
          '& a, & button': {
            py: 1,
            color: 'inherit',
            fontSize: 'inherit',
            textDecoration: 'none',
          },
          '& a:hover': { textDecoration: 'underline' },
        }}
      >
        <Box sx={{ display: { xs: 'none', md: 'block' }, mr: 'auto' }}>
          {t('freeDeliveryNote')}
        </Box>
        {LINKS.map(({ label, to }) => (
          <Link key={to} to={to}>
            {t(label)}
          </Link>
        ))}
        <LanguageButton />
      </Container>
    </Box>
  )
}
