import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { Navigate } from 'react-router'
import { useCurrentUser } from '../../auth/use-auth'
import { useLanguage } from '../../i18n/language-context'
import { ApplicationForm } from '../../seller/ApplicationForm'
import { SampleNotice } from '../../seller/SampleNotice'
import { useVendor } from '../../seller/use-vendor'
import { MessagePage } from '../MessagePage'

/** The form to become a seller, or to correct a rejected application. */
export const ApplyPage = () => {
  const { t } = useLanguage()
  const { user } = useCurrentUser()
  const { vendor, isAdmin, isPending } = useVendor()

  if (isAdmin) return <MessagePage message="noAccess" />
  if (!user || isPending) return null
  if (vendor && vendor.status !== 'REJECTED') {
    return <Navigate to="/sell/status" replace />
  }

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto' }}>
      <Typography
        variant="h1"
        sx={{ mb: 2.5, fontSize: { xs: '1.75rem', md: '2.25rem' }, letterSpacing: '-0.02em' }}
      >
        {t(vendor ? 'sellerFix' : 'applyTitle')}
      </Typography>
      <SampleNotice />
      <ApplicationForm user={user} vendor={vendor} />
    </Box>
  )
}
