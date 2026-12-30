import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { useQueryClient } from '@tanstack/react-query'
import {
  deleteSample,
  setVendorStatus,
  VENDOR_STATUSES,
  type Vendor,
} from '../api/vendors'
import { useCurrentUser } from '../auth/use-auth'
import { vendorKey } from './use-vendor'

const SAMPLE_REASON = 'The GST number belongs to a different business name.'

/**
 * TEMPORARY: says that nothing is really sent, and switches between statuses.
 * Delete this file when the Vendor Service exists.
 */
export const SampleNotice = ({ vendor }: { vendor?: Vendor }) => {
  const queryClient = useQueryClient()
  const { user } = useCurrentUser()
  if (!user) return null

  const show = (next: Vendor | null) =>
    queryClient.setQueryData(vendorKey(user.id), next)

  return (
    <Alert severity="info" sx={{ mb: 2, borderRadius: '16px' }}>
      Preview: nothing is sent, and answers stay in this browser. Use made-up
      GST and PAN numbers.
      {vendor && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
          {VENDOR_STATUSES.map((status) => (
            <Button
              key={status}
              size="small"
              variant={vendor.status === status ? 'contained' : 'outlined'}
              onClick={async () =>
                show(
                  await setVendorStatus(
                    user.id,
                    status,
                    status === 'REJECTED' ? SAMPLE_REASON : null,
                  ),
                )
              }
            >
              {status}
            </Button>
          ))}
          <Button
            size="small"
            onClick={() => {
              deleteSample(user.id)
              show(null)
            }}
          >
            Start again
          </Button>
        </Box>
      )}
    </Alert>
  )
}
