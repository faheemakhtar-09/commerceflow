import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { alpha, darken, ThemeProvider } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { Navigate, Outlet, useNavigate } from 'react-router'
import bagImage from '../assets/auth/bag.webp'
import kurtaImage from '../assets/auth/kurta.webp'
import mixerImage from '../assets/auth/mixer.webp'
import phoneImage from '../assets/auth/phone.webp'
import { NameForm } from '../auth/NameForm'
import { useCurrentUser } from '../auth/use-auth'
import { useReturnPath } from '../auth/use-return-path'
import { Logo } from '../components/Logo'
import { useLanguage } from '../i18n/language-context'
import { createAuthTheme } from '../theme/create-auth-theme'

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
] as const

const LanguageSwitch = () => {
  const { t, language, toggleLanguage } = useLanguage()

  return (
    <Box
      role="group"
      aria-label={t('language')}
      sx={{ display: 'flex', p: 0.5, borderRadius: 99, bgcolor: 'background.paper' }}
    >
      {LANGUAGES.map(({ code, label }) => {
        const selected = code === language
        return (
          <Button
            key={code}
            lang={code}
            size="small"
            aria-pressed={selected}
            onClick={selected ? undefined : toggleLanguage}
            sx={{
              px: 1.5,
              color: selected ? 'text.primary' : 'text.secondary',
              fontWeight: 500,
              bgcolor: selected ? 'background.section' : undefined,
            }}
          >
            {label}
          </Button>
        )
      })}
    </Box>
  )
}

const PicturePanel = () => {
  const { t } = useLanguage()

  return (
    <Box
      sx={(theme) => {
        const { main } = theme.palette.primary
        return {
          display: { xs: 'none', md: 'block' },
          position: 'relative',
          flex: 1,
          minWidth: 0,
          p: 5,
          overflow: 'hidden',
          borderRadius: '24px',
          // Dark in every theme, so the white text is always readable.
          color: '#ffffff',
          background: `
            radial-gradient(circle at 100% 100%, ${main}, transparent 65%),
            radial-gradient(circle at 0% 60%, ${alpha(main, 0.55)}, transparent 50%),
            ${darken(main, 0.72)}`,
        }
      }}
    >
      <Typography
        sx={{
          position: 'relative',
          zIndex: 1,
          fontSize: 'clamp(1.6rem, 2.6vw, 2.25rem)',
          fontWeight: 600,
          letterSpacing: '-0.02em',
          lineHeight: 1.2,
          whiteSpace: 'pre-line',
        }}
      >
        {t('authPanel')}
      </Typography>
      {/* Decorative, so screen readers skip the pictures. */}
      <Box
        sx={{
          position: 'absolute',
          top: 200,
          left: 48,
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 210px)',
          gap: 2.5,
          transform: 'rotate(-10deg)',
          transformOrigin: 'top left',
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
        {[kurtaImage, phoneImage, mixerImage, bagImage].map((src) => (
          <img key={src} src={src} alt="" width={377} height={377} />
        ))}
      </Box>
    </Box>
  )
}

/** Layout for login and sign up. Sends logged-in users back to the store. */
export const AuthLayout = () => {
  const { t } = useLanguage()
  const { user, isPending } = useCurrentUser()
  const from = useReturnPath()
  const navigate = useNavigate()

  if (user?.name) return <Navigate to={from} replace />

  return (
    <ThemeProvider theme={createAuthTheme}>
      <Box
        sx={(theme) => {
          const { main } = theme.palette.primary
          return {
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            minHeight: '100dvh',
            px: { xs: 1.5, sm: 3 },
            py: { xs: 1.5, sm: 2.5 },
            background: `
              radial-gradient(circle at 10% 0%, ${alpha(main, 0.22)}, transparent 45%),
              radial-gradient(circle at 95% 100%, ${alpha(main, 0.18)}, transparent 45%),
              ${theme.palette.background.section}`,
          }
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            maxWidth: 1080,
            mx: 'auto',
            px: 0.5,
          }}
        >
          <Logo />
          <LanguageSwitch />
        </Box>
        <Box
          sx={{
            display: 'flex',
            width: '100%',
            maxWidth: { xs: 480, md: 1080 },
            minHeight: { md: 620 },
            m: 'auto',
            p: { md: 1.5 },
            borderRadius: { xs: '24px', md: '36px' },
            bgcolor: 'background.paper',
            boxShadow: '0 24px 64px rgb(0 0 0 / 0.12)',
          }}
        >
          <PicturePanel />
          <Box
            sx={{
              flex: 1,
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              px: { xs: 2.5, sm: 5 },
              py: { xs: 3.5, md: 3 },
            }}
          >
            <Box component="main" sx={{ width: '100%', maxWidth: 400, m: 'auto' }}>
              {user ? (
                <NameForm onSkip={() => navigate(from, { replace: true })} />
              ) : (
                !isPending && <Outlet />
              )}
            </Box>
            <Typography
              sx={{
                mt: 3,
                color: 'text.secondary',
                fontSize: '0.8125rem',
                textAlign: 'center',
              }}
            >
              {t('terms')}
            </Typography>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  )
}
