import EmailIcon from '@mui/icons-material/EmailOutlined'
import PhoneIcon from '@mui/icons-material/PhoneAndroidOutlined'
import Box from '@mui/material/Box'
import { NavLink } from 'react-router'
import { useLanguage } from '../i18n/language-context'
import { useReturnPath } from './use-return-path'

/** Switches between mobile and email, for login or for sign up. */
export const MethodTabs = ({ page }: { page: '/login' | '/register' }) => {
  const { t } = useLanguage()
  const from = useReturnPath()

  return (
    <Box
      component="nav"
      aria-label={t('method')}
      sx={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 0.5,
        p: 0.5,
        mb: 3,
        borderRadius: 99,
        bgcolor: 'background.section',
        '& a': {
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
          minHeight: 44,
          borderRadius: 99,
          color: 'text.secondary',
          fontWeight: 500,
          textDecoration: 'none',
        },
        '& a:hover': { color: 'text.primary' },
        '& a.active': {
          bgcolor: 'background.paper',
          color: 'text.primary',
          fontWeight: 600,
          boxShadow: '0 1px 4px rgb(0 0 0 / 0.16)',
        },
        '& a:focus-visible': {
          outline: '2px solid',
          outlineColor: 'primary.main',
        },
      }}
    >
      <NavLink to={page} end replace state={{ from }}>
        <PhoneIcon fontSize="small" />
        {t('mobileTab')}
      </NavLink>
      <NavLink to={`${page}/email`} replace state={{ from }}>
        <EmailIcon fontSize="small" />
        {t('email')}
      </NavLink>
    </Box>
  )
}
