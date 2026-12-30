import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import { useQueryClient } from '@tanstack/react-query'
import { SAMPLE_VENDORS } from '../api/sample-vendors'
import { deleteSample } from '../api/vendors'
import { SELLERS_KEY } from './sellers-key'

/**
 * TEMPORARY: says that these sellers are not real.
 * Delete this file when the Vendor Service exists.
 */
export const AdminSampleNotice = () => {
  const queryClient = useQueryClient()

  return (
    <Alert
      severity="info"
      sx={{ mb: 2 }}
      action={
        <Button
          color="inherit"
          size="small"
          onClick={() => {
            SAMPLE_VENDORS.forEach(({ id }) => deleteSample(id))
            void queryClient.invalidateQueries({ queryKey: SELLERS_KEY })
          }}
        >
          Reset samples
        </Button>
      }
    >
      Preview: made-up sellers, plus applications sent from this browser.
      Nothing is saved on the server.
    </Alert>
  )
}
