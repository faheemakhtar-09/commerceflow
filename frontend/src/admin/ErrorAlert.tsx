import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import { getErrorMessage } from '../api/error-messages'
import { useLanguage } from '../i18n/language-context'

interface ErrorAlertProps {
  /** Shows nothing when this is null. */
  error: unknown
  onRetry?: () => void
}

export const ErrorAlert = ({ error, onRetry }: ErrorAlertProps) => {
  const { t } = useLanguage()
  if (error === null) return null

  return (
    <Alert
      severity="error"
      sx={{ mb: 2 }}
      action={
        onRetry && (
          <Button color="inherit" size="small" onClick={onRetry}>
            {t('tryAgain')}
          </Button>
        )
      }
    >
      {t(getErrorMessage(error))}
    </Alert>
  )
}
