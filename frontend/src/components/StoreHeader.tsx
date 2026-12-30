import PersonIcon from '@mui/icons-material/PersonOutlined'
import CartIcon from '@mui/icons-material/ShoppingCartOutlined'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Container from '@mui/material/Container'
import { Link, useLocation } from 'react-router'
import type { User } from '../api/auth'
import { useLanguage } from '../i18n/language-context'
import { storeWidth } from '../layouts/store-width'
import { AccountMenu } from './AccountMenu'
import { CategoryMenu } from './CategoryMenu'
import { DeliveryLocation } from './DeliveryLocation'
import { headerActionStyles } from './header-styles'
import { Logo } from './Logo'
import { SearchBar } from './SearchBar'
import { TopStrip } from './TopStrip'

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
      <TopStrip />
      <Container
        maxWidth={false}
        sx={{
          ...storeWidth,
          display: 'grid',
          alignItems: 'center',
          columnGap: { xs: 1, md: 4 },
          rowGap: 1.5,
          py: { xs: 1.5, md: 2 },
          gridTemplateColumns: { xs: 'minmax(0, 1fr) auto', lg: 'auto 1fr auto auto' },
          gridTemplateAreas: {
            xs: '"logo actions" "search search" "location location"',
            lg: '"logo search location actions"',
          },
        }}
      >
        <Box sx={{ gridArea: 'logo' }}>
          <Logo color="text.primary" />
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
            gap: { xs: 1, md: 3 },
          }}
        >
          {user ? (
            <AccountMenu user={user} icon={<PersonIcon fontSize="small" />} />
          ) : (
            <ButtonBase
              component={Link}
              to="/login"
              state={{ from: pathname + search }}
              sx={headerActionStyles}
            >
              <PersonIcon fontSize="small" />
              {t('login')}
            </ButtonBase>
          )}
          <ButtonBase
            component={Link}
            to="/bag"
            aria-label={`${t('bag')}: ${bagCount}`}
            sx={headerActionStyles}
          >
            {/* No number is shown while the cart is empty. */}
            <Badge
              badgeContent={bagCount}
              color="primary"
              sx={{ mr: bagCount ? 0.75 : 0, '& .MuiBadge-badge': { fontWeight: 600 } }}
            >
              <CartIcon />
            </Badge>
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
              {t('bag')}
            </Box>
          </ButtonBase>
        </Box>
      </Container>
      <CategoryMenu />
    </Box>
  )
}
