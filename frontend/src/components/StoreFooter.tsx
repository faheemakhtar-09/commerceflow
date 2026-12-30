import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { useLanguage } from '../i18n/language-context'

export const StoreFooter = () => {
  const { t } = useLanguage()

  return (
    <Box
      component="footer"
      sx={{ bgcolor: 'secondary.main', color: 'secondary.contrastText', py: 4 }}
    >
      <Container maxWidth="xl">
        <Typography sx={{ fontSize: '1.25rem', fontWeight: 700 }}>
          CommerceFlow
        </Typography>
        <Typography>{t('footerText')}</Typography>
      </Container>
    </Box>
  )
}
