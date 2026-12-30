import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { Link } from 'react-router'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'

/** A page with only a message, such as "not found". */
export const MessagePage = ({ message }: { message: MessageKey }) => {
  const { t } = useLanguage()

  return (
    <Container sx={{ py: { xs: 6, md: 10 }, textAlign: 'center' }}>
      <Typography variant="h2" component="h1" sx={{ mb: 3 }}>
        {t(message)}
      </Typography>
      <Button component={Link} to="/" variant="outlined">
        {t('backHome')}
      </Button>
    </Container>
  )
}
