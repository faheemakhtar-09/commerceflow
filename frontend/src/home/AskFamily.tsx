import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { useLanguage } from '../i18n/language-context'

/** Opens WhatsApp with a message and a link to the store. */
export const AskFamily = () => {
  const { t } = useLanguage()
  const message = `${t('shareText')} ${window.location.origin}`

  return (
    <Box
      component="section"
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2.5,
        mt: { xs: 5, md: 7 },
        p: { xs: 2.5, md: 4.5 },
        border: 1,
        borderColor: 'divider',
        borderRadius: '14px',
      }}
    >
      <div>
        <Typography variant="h2" sx={{ fontSize: '1.375rem', fontWeight: 600 }}>
          {t('askFamily')}
        </Typography>
        <Typography sx={{ mt: 0.5, color: 'text.secondary' }}>
          {t('askFamilyText')}
        </Typography>
      </div>
      <Button
        href={`https://wa.me/?${new URLSearchParams({ text: message })}`}
        target="_blank"
        rel="noopener"
        variant="contained"
        size="large"
        sx={{ minHeight: 48, borderRadius: '8px' }}
      >
        {t('shareOnWhatsApp')}
      </Button>
    </Box>
  )
}
