import ButtonBase from '@mui/material/ButtonBase'
import Box from '@mui/material/Box'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Snackbar from '@mui/material/Snackbar'
import { useState } from 'react'
import { Link } from 'react-router'
import type { User } from '../api/auth'
import { useLogout } from '../auth/use-auth'
import { useLanguage } from '../i18n/language-context'
import { headerActionStyles } from './header-styles'

export const AccountMenu = ({ user }: { user: User }) => {
  const { t } = useLanguage()
  const logout = useLogout()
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
        <MenuItem
          onClick={() => {
            close()
            logout.mutate()
          }}
        >
          {t('logout')}
        </MenuItem>
      </Menu>
      <Snackbar
        open={logout.isError}
        autoHideDuration={6000}
        onClose={() => logout.reset()}
        message={t('logoutFailed')}
      />
    </>
  )
}
