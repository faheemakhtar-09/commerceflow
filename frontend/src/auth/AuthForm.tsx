import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import type { ReactNode, SubmitEventHandler } from 'react'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'
import { getErrorMessage } from '../api/error-messages'

interface AuthFormProps {
  title: MessageKey
  text?: ReactNode
  submitLabel: MessageKey
  loading: boolean
  /** The error of the last request, if it failed. */
  error: unknown
  onSubmit: SubmitEventHandler<HTMLFormElement>
  /** The fields. */
  children: ReactNode
  /** Shown below the button. */
  footer?: ReactNode
}

export const AuthForm = ({
  title,
  text,
  submitLabel,
  loading,
  error,
  onSubmit,
  children,
  footer,
}: AuthFormProps) => {
  const { t } = useLanguage()

  return (
    <>
      <Typography variant="h1" sx={{ fontSize: '2.1rem', fontWeight: 600 }}>
        {t(title)}
      </Typography>
      {text && (
        <Typography component="div" sx={{ mt: 1, color: 'text.secondary' }}>
          {text}
        </Typography>
      )}
      <Box component="form" noValidate onSubmit={onSubmit} sx={{ mt: 4 }}>
        {children}
        {error !== null && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {t(getErrorMessage(error))}
          </Alert>
        )}
        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          loading={loading}
          sx={{ minHeight: 52, mt: 1 }}
        >
          {t(submitLabel)}
        </Button>
      </Box>
      {footer && <Box sx={{ mt: 3 }}>{footer}</Box>}
    </>
  )
}
