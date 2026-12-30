import BagIcon from '@mui/icons-material/LocalMallOutlined'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Container from '@mui/material/Container'
import { Link, useLocation } from 'react-router'
import type { User } from '../api/auth'
import { useLanguage } from '../i18n/language-context'
import { AccountMenu } from './AccountMenu'
import { CategoryMenu } from './CategoryMenu'
import { DeliveryLocation } from './DeliveryLocation'
import { headerActionStyles } from './header-styles'
import { LanguageButton } from './LanguageButton'
import { Logo } from './Logo'
import { SearchBar } from './SearchBar'

interface StoreHeaderProps {
  /** The logged-in user, or null for a visitor. */
  user: User | null
  bagCount: number
}

/** Header for visitors and customers. */
export const StoreHeader = ({ user, bagCount }: StoreHeaderProps) => {
  const { t } = useLanguage()
  const { pathname, search } = useLocation()

  return (
    <Box component="header">
      <Container
        maxWidth="xl"
        sx={{
          display: 'grid',
          alignItems: 'center',
          columnGap: { xs: 1, md: 3.5 },
          rowGap: 1.5,
          py: { xs: 1.5, md: 2 },
          gridTemplateColumns: { xs: 'minmax(0, 1fr) auto', lg: 'auto auto 1fr auto' },
          gridTemplateAreas: {
            xs: '"logo actions" "search search" "location location"',
            lg: '"logo location search actions"',
          },
        }}
      >
        <Box sx={{ gridArea: 'logo' }}>
          <Logo />
        </Box>
        <Box sx={{ gridArea: 'location' }}>
          <DeliveryLocation />
        </Box>
        <Box sx={{ gridArea: 'search' }}>
          <SearchBar />
        </Box>
        <Box
          sx={{
            gridArea: 'actions',
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 0.5, md: 2 },
          }}
        >
          <LanguageButton />
          {user ? (
            <AccountMenu user={user} />
          ) : (
            <ButtonBase
              component={Link}
              to="/login"
              state={{ from: pathname + search }}
              sx={headerActionStyles}
            >
              {t('login')}
            </ButtonBase>
          )}
          <ButtonBase
            component={Link}
            to="/bag"
            aria-label={`${t('bag')}: ${bagCount}`}
            sx={headerActionStyles}
          >
            <BagIcon sx={{ color: 'primary.main' }} />
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
              {t('bag')}
            </Box>
            <Box
              component="span"
              sx={{
                minWidth: 26,
                height: 26,
                px: 0.75,
                borderRadius: '13px',
                bgcolor: 'primary.light',
                // Dark in every theme, because primary.light is always pale.
                color: '#222326',
                fontSize: '0.9rem',
                fontWeight: 700,
                lineHeight: '26px',
                textAlign: 'center',
              }}
            >
              {bagCount}
            </Box>
          </ButtonBase>
        </Box>
      </Container>
      <CategoryMenu />
    </Box>
  )
}
