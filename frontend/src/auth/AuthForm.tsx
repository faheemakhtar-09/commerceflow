import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { alpha } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import type { ReactNode, SubmitEventHandler } from 'react'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'

interface AuthFormProps {
  title: MessageKey
  text?: ReactNode
  /** Shown above the fields, such as the choice of mobile or email. */
  tabs?: ReactNode
  submitLabel: MessageKey
  loading: boolean
  onSubmit: SubmitEventHandler<HTMLFormElement>
  /** The fields. */
  children: ReactNode
  /** Shown below the button. */
  footer?: ReactNode
}

export const AuthForm = ({
  title,
  text,
  tabs,
  submitLabel,
  loading,
  onSubmit,
  children,
  footer,
}: AuthFormProps) => {
  const { t } = useLanguage()

  return (
    <>
      <Typography variant="h1" sx={{ fontSize: { xs: '1.75rem', md: '2rem' }, letterSpacing: '-0.02em' }}>
        {t(title)}
      </Typography>
      {text && (
        <Typography component="div" sx={{ mt: 1, color: 'text.secondary' }}>
          {text}
        </Typography>
      )}
      <Box component="form" noValidate onSubmit={onSubmit} sx={{ mt: 3.5 }}>
        {tabs}
        {children}
        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          loading={loading}
          sx={(theme) => ({
            minHeight: 54,
            mt: 1,
            fontSize: '1rem',
            boxShadow: `0 10px 24px ${alpha(theme.palette.primary.main, 0.32)}`,
          })}
        >
          {t(submitLabel)}
        </Button>
      </Box>
      {footer && <Box sx={{ mt: 3 }}>{footer}</Box>}
    </>
  )
}
