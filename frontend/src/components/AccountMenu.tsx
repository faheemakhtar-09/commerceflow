import ButtonBase from '@mui/material/ButtonBase'
import Box from '@mui/material/Box'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import type { User } from '../api/auth'
import { useLogout } from '../auth/use-auth'
import { useLanguage } from '../i18n/language-context'
import { SELLER_LINKS } from '../seller/links'
import { useVendor } from '../seller/use-vendor'
import { headerActionStyles } from './header-styles'

interface AccountMenuProps {
  user: User
  /** Shown before the name. */
  icon?: ReactNode
}

export const AccountMenu = ({ user, icon }: AccountMenuProps) => {
  const { t } = useLanguage()
  const logout = useLogout()
  const { vendor, isAdmin, isPending } = useVendor()
  const sellerLink = SELLER_LINKS[vendor?.status ?? 'NONE']
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const close = () => setAnchor(null)

  return (
    <>
      <ButtonBase
        onClick={(event) => setAnchor(event.currentTarget)}
        aria-haspopup="menu"
        aria-expanded={anchor !== null}
        sx={headerActionStyles}
      >
        {icon}
        <Box
          component="span"
          sx={{
            maxWidth: { xs: 72, sm: 120 },
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {user.name?.split(' ')[0] ?? t('account')}
        </Box>
      </ButtonBase>
      <Menu anchorEl={anchor} open={anchor !== null} onClose={close}>
        {user.role === 'ADMIN' && (
          <MenuItem component={Link} to="/admin" onClick={close}>
            {t('adminPanel')}
          </MenuItem>
        )}
        <MenuItem component={Link} to="/account" onClick={close}>
          {t('account')}
        </MenuItem>
        {!isAdmin && !isPending && (
          <MenuItem component={Link} to={sellerLink.to} onClick={close}>
            {t(sellerLink.label)}
          </MenuItem>
        )}
        <MenuItem
          onClick={() => {
            close()
            logout.mutate()
          }}
        >
          {t('logout')}
        </MenuItem>
      </Menu>
    </>
  )
}
