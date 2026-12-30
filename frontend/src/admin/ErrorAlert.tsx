import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import { getErrorText } from '../api/error-messages'
import { useLanguage } from '../i18n/language-context'

interface ErrorAlertProps {
  /** Shows nothing when this is null. */
  error: unknown
  onRetry: () => void
}

/** For data that could not be loaded. Failed actions show a toast instead. */
export const ErrorAlert = ({ error, onRetry }: ErrorAlertProps) => {
  const { t, language } = useLanguage()
  if (error === null) return null

  return (
    <Alert
      severity="error"
      sx={{ mb: 2 }}
      action={
        <Button color="inherit" size="small" onClick={onRetry}>
          {t('tryAgain')}
        </Button>
      }
    >
      {getErrorText(error, language)}
    </Alert>
  )
}
