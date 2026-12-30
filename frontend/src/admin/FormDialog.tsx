import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import { useId, type ReactNode, type SubmitEventHandler } from 'react'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'
import { ErrorAlert } from './ErrorAlert'

interface FormDialogProps {
  title: MessageKey
  loading: boolean
  error: unknown
  onSubmit: SubmitEventHandler<HTMLFormElement>
  onClose: () => void
  maxWidth?: 'sm' | 'md'
  children: ReactNode
}

/** Render it only while it is needed: it is always open. */
export const FormDialog = ({
  title,
  loading,
  error,
  onSubmit,
  onClose,
  maxWidth = 'sm',
  children,
}: FormDialogProps) => {
  const { t } = useLanguage()
  const id = useId()

  return (
    // Closes only with the buttons or Escape, so a stray click loses no work.
    <Dialog
      open
      onClose={(_event, reason) => {
        if (reason === 'escapeKeyDown' && !loading) onClose()
      }}
      fullWidth
      maxWidth={maxWidth}
      aria-labelledby={`${id}-title`}
    >
      <DialogTitle id={`${id}-title`}>{t(title)}</DialogTitle>
      <DialogContent>
        <form id={`${id}-form`} noValidate onSubmit={onSubmit}>
          {children}
        </form>
        <ErrorAlert error={error} />
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button
          onClick={onClose}
          disabled={loading}
          sx={{ color: 'text.primary' }}
        >
          {t('cancel')}
        </Button>
        <Button
          type="submit"
          form={`${id}-form`}
          variant="contained"
          loading={loading}
        >
          {t('save')}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
