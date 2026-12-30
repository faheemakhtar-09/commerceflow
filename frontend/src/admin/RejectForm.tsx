import Typography from '@mui/material/Typography'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { FormField } from '../components/FormField'
import { zodForm } from '../components/zod-form'
import { FormDialog } from './FormDialog'
import { rejectSchema } from './schemas'

interface RejectFormProps {
  shopName: string
  onReject: (reason: string) => Promise<unknown>
  onClose: () => void
}

/** Asks what the seller must fix. */
export const RejectForm = ({ shopName, onReject, onClose }: RejectFormProps) => {
  const { register, handleSubmit, formState } = useForm({
    resolver: zodForm(rejectSchema),
    defaultValues: { reason: '' },
  })
  const reject = useMutation({
    mutationFn: onReject,
    meta: { success: 'sellerRejected' },
    onSuccess: onClose,
  })

  return (
    <FormDialog
      title="rejectTitle"
      submitLabel="reject"
      loading={reject.isPending}
      onSubmit={handleSubmit(({ reason }) => reject.mutate(reason))}
      onClose={onClose}
    >
      <Typography sx={{ mb: 2, fontWeight: 600, overflowWrap: 'anywhere' }}>
        {shopName}
      </Typography>
      <FormField
        {...register('reason')}
        label="rejectReason"
        hint="rejectReasonHint"
        error={formState.errors.reason}
        multiline
        minRows={3}
      />
    </FormDialog>
  )
}
