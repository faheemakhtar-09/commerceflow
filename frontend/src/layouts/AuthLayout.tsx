import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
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

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
] as const

const PicturePanel = () => {
  const { t } = useLanguage()

  return (
    <Box
      sx={{
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 4,
        flex: 1,
        p: 5,
        bgcolor: 'background.panel',
        color: 'background.panelText',
      }}
    >
      <Logo color="inherit" />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 1.5,
          width: '100%',
          maxWidth: 'min(392px, 50vh)',
          mx: 'auto',
          '& img': { display: 'block', width: '100%', borderRadius: '4%' },
        }}
      >
        {/* Decorative, so screen readers skip them. */}
        {[kurtaImage, phoneImage, mixerImage, bagImage].map((src) => (
          <img key={src} src={src} alt="" width={377} height={377} style={{ height: 'auto' }} />
        ))}
      </Box>
      <Typography
        sx={{
          fontSize: 'clamp(1.4rem, 2.2vw, 1.75rem)',
          fontWeight: 600,
          lineHeight: 1.35,
          whiteSpace: 'pre-line',
        }}
      >
        {t('authPanel')}
      </Typography>
    </Box>
  )
}

/** Layout for login and sign up. Sends logged-in users back to the store. */
export const AuthLayout = () => {
  const { t, language, toggleLanguage } = useLanguage()
  const { user, isPending } = useCurrentUser()
  const from = useReturnPath()
  const navigate = useNavigate()

  if (user?.name) return <Navigate to={from} replace />

  return (
    <Box sx={{ display: 'flex', minHeight: '100dvh' }}>
      <PicturePanel />
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          px: { xs: 2, sm: 4 },
          py: { xs: 2, md: 3.5 },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box sx={{ display: { md: 'none' } }}>
            <Logo />
          </Box>
          <Box
            role="group"
            aria-label={t('language')}
            sx={{ ml: 'auto', display: 'flex', gap: 0.5 }}
          >
            {LANGUAGES.map(({ code, label }) => {
              const selected = code === language
              return (
                <Button
                  key={code}
                  lang={code}
                  aria-pressed={selected}
                  onClick={selected ? undefined : toggleLanguage}
                  sx={{
                    color: 'text.primary',
                    fontWeight: 500,
                    bgcolor: selected ? 'background.section' : undefined,
                  }}
                >
                  {label}
                </Button>
              )
            })}
          </Box>
        </Box>
        <Box
          component="main"
          sx={{ width: '100%', maxWidth: 380, m: 'auto', py: { xs: 4, md: 3 } }}
        >
          {user ? (
            <NameForm onSkip={() => navigate(from, { replace: true })} />
          ) : (
            !isPending && <Outlet />
          )}
        </Box>
        <Typography
          sx={{ color: 'text.secondary', fontSize: '0.875rem', textAlign: 'center' }}
        >
          {t('terms')}
        </Typography>
      </Box>
    </Box>
  )
}
