import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Typography from '@mui/material/Typography'
import { useMutation } from '@tanstack/react-query'
import { useId } from 'react'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'

interface ConfirmDialogProps {
  title: MessageKey
  text: MessageKey
  confirmLabel: MessageKey
  /** Shown in a toast afterwards. */
  success: MessageKey
  /** What the action applies to. */
  itemName: string
  onConfirm: () => Promise<unknown>
  onClose: () => void
}

/** Render it only while it is needed: it is always open. */
export const ConfirmDialog = ({
  title,
  text,
  confirmLabel,
  success,
  itemName,
  onConfirm,
  onClose,
}: ConfirmDialogProps) => {
  const { t } = useLanguage()
  const titleId = useId()
  const confirm = useMutation({
    mutationFn: onConfirm,
    meta: { success },
    onSuccess: onClose,
  })
  const close = confirm.isPending ? undefined : onClose

  return (
    <Dialog open onClose={close} fullWidth maxWidth="xs" aria-labelledby={titleId}>
      <DialogTitle id={titleId}>{t(title)}</DialogTitle>
      <DialogContent>
        <Typography sx={{ mb: 1, fontWeight: 600, overflowWrap: 'anywhere' }}>
          {itemName}
        </Typography>
        <Typography>{t(text)}</Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={close} sx={{ color: 'text.primary' }}>
          {t('cancel')}
        </Button>
        <Button
          variant="contained"
          loading={confirm.isPending}
          onClick={() => confirm.mutate()}
        >
          {t(confirmLabel)}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
