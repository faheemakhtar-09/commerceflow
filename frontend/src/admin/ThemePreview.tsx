import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { getContrastRatio, ThemeProvider } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import type { SiteTheme } from '../api/themes'
import { useLanguage } from '../i18n/language-context'
import { createSiteTheme } from '../theme/create-site-theme'

/** A small sample of the site in this theme. Its colors must be valid. */
export const ThemePreview = ({ theme }: { theme: SiteTheme }) => {
  const { t } = useLanguage()
  const readable =
    getContrastRatio(theme.textColor, theme.backgroundColor) >= 4.5

  return (
    <>
      <ThemeProvider theme={createSiteTheme(theme)}>
        <Box
          sx={{
            overflow: 'hidden',
            border: 1,
            borderColor: 'divider',
            borderRadius: 1,
            bgcolor: 'background.default',
            color: 'text.primary',
            fontFamily: 'fontFamily',
          }}
        >
          <Box sx={{ px: 2, py: 1.25, color: 'primary.main', fontWeight: 700 }}>
            CommerceFlow
          </Box>
          <Box
            sx={{
              px: 2,
              py: 0.75,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              fontSize: '0.875rem',
            }}
          >
            {t('fashion')}
          </Box>
          <Box sx={{ px: 2, py: 2, bgcolor: 'background.section' }}>
            <Typography sx={{ mb: 1.5, fontSize: '0.9rem' }}>
              {t('previewText')}
            </Typography>
            {/* Looks like buttons, but there is nothing to click. */}
            <Box inert sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              <Button size="small" variant="contained">
                {t('addToCart')}
              </Button>
              <Button size="small" variant="outlined">
                {t('login')}
              </Button>
            </Box>
          </Box>
          <Box
            sx={{
              px: 2,
              py: 1,
              bgcolor: 'secondary.main',
              color: 'secondary.contrastText',
              fontSize: '0.8rem',
            }}
          >
            {t('footerText')}
          </Box>
        </Box>
      </ThemeProvider>
      {!readable && (
        <Alert severity="warning" sx={{ mt: 1.5 }}>
          {t('lowContrast')}
        </Alert>
      )}
    </>
  )
}
