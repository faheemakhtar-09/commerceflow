import CategoryIcon from '@mui/icons-material/CategoryOutlined'
import LinkIcon from '@mui/icons-material/Link'
import MenuIcon from '@mui/icons-material/Menu'
import PaletteIcon from '@mui/icons-material/PaletteOutlined'
import PeopleIcon from '@mui/icons-material/PeopleOutlined'
import ProductIcon from '@mui/icons-material/Inventory2Outlined'
import BrandIcon from '@mui/icons-material/SellOutlined'
import SellerIcon from '@mui/icons-material/StorefrontOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import { useState } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import { useCurrentUser } from '../auth/use-auth'
import { AccountMenu } from '../components/AccountMenu'
import { LanguageButton } from '../components/LanguageButton'
import { Logo } from '../components/Logo'
import { useLanguage } from '../i18n/language-context'

const SIDEBAR_WIDTH = 232

const MENU = [
  { label: 'products', path: '/admin/products', Icon: ProductIcon },
  { label: 'categories', path: '/admin/categories', Icon: CategoryIcon },
  { label: 'brands', path: '/admin/brands', Icon: BrandIcon },
  { label: 'menuLinks', path: '/admin/links', Icon: LinkIcon },
  { label: 'sellers', path: '/admin/sellers', Icon: SellerIcon },
  { label: 'users', path: '/admin/users', Icon: PeopleIcon },
  { label: 'themes', path: '/admin/themes', Icon: PaletteIcon },
] as const

const Sidebar = ({ onNavigate }: { onNavigate?: () => void }) => {
  const { t } = useLanguage()

  return (
    <Box
      sx={{
        width: SIDEBAR_WIDTH,
        minHeight: '100%',
        p: 2,
        bgcolor: 'secondary.main',
        color: 'secondary.contrastText',
      }}
    >
      <Box sx={{ px: 1.5, pt: 1, pb: 3 }}>
        <Logo color="inherit" small />
      </Box>
      <Box
        component="nav"
        aria-label={t('adminMenu')}
        sx={{
          display: 'grid',
          gap: 0.5,
          '& a': {
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            px: 1.5,
            py: 1.1,
            borderRadius: 1,
            color: 'inherit',
            fontWeight: 500,
            textDecoration: 'none',
          },
          '& a:hover': {
            bgcolor: 'color-mix(in srgb, currentColor 12%, transparent)',
          },
          '& a.active': {
            bgcolor: 'primary.main',
            color: 'primary.contrastText',
          },
          '& a:focus-visible': { outline: '2px solid currentColor' },
        }}
      >
        {MENU.map(({ label, path, Icon }) => (
          <NavLink key={path} to={path} onClick={onNavigate}>
            <Icon fontSize="small" />
            {t(label)}
          </NavLink>
        ))}
      </Box>
    </Box>
  )
}

/** Layout for the admin pages. */
export const AdminLayout = () => {
  const { t } = useLanguage()
  const { user } = useCurrentUser()
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <Box sx={{ display: 'flex', minHeight: '100dvh' }}>
      <Box sx={{ display: { xs: 'none', md: 'block' }, flexShrink: 0 }}>
        <Sidebar />
      </Box>
      <Drawer open={menuOpen} onClose={closeMenu}>
        <Sidebar onNavigate={closeMenu} />
      </Drawer>

      <Box sx={{ flex: 1, minWidth: 0, bgcolor: 'background.section' }}>
        <Box
          component="header"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 0.5, sm: 2 },
            px: { xs: 1.5, md: 4 },
            py: 1,
            bgcolor: 'background.paper',
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <IconButton
            aria-label={t('openMenu')}
            onClick={() => setMenuOpen(true)}
            sx={{ display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Button
            component={Link}
            to="/"
            size="small"
            sx={{ mr: 'auto', color: 'text.primary' }}
          >
            {t('viewStore')}
          </Button>
          <LanguageButton />
          {user && <AccountMenu user={user} />}
        </Box>
        <Box component="main" sx={{ px: { xs: 1.5, md: 4 }, py: { xs: 2, md: 4 } }}>
          <Outlet />
        </Box>
      </Box>
      <ScrollRestoration />
    </Box>
  )
}
