import ApprovedIcon from '@mui/icons-material/CheckCircleOutlined'
import RejectedIcon from '@mui/icons-material/EditOutlined'
import PendingIcon from '@mui/icons-material/HourglassTopOutlined'
import SuspendedIcon from '@mui/icons-material/PauseCircleOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { Link, Navigate } from 'react-router'
import { useLanguage } from '../../i18n/language-context'
import { ApplicationDetails } from '../../seller/ApplicationDetails'
import { Progress } from '../../seller/Progress'
import { SampleNotice } from '../../seller/SampleNotice'
import { cardStyles } from '../../seller/styles'
import { useVendor } from '../../seller/use-vendor'
import { MessagePage } from '../MessagePage'

const PROGRESS = ['progressSent', 'progressCheck', 'progressSell'] as const

const CONTENT = {
  PENDING: {
    Icon: PendingIcon,
    title: 'pendingTitle',
    text: 'pendingText',
    step: 1,
    link: { label: 'backHome', to: '/' },
  },
  REJECTED: {
    Icon: RejectedIcon,
    title: 'rejectedTitle',
    text: 'rejectedText',
    step: 1,
    link: { label: 'fixAndSend', to: '/sell/apply' },
  },
  APPROVED: {
    Icon: ApprovedIcon,
    title: 'approvedTitle',
    text: 'approvedText',
    step: 2,
    link: { label: 'backHome', to: '/' },
  },
  SUSPENDED: {
    Icon: SuspendedIcon,
    title: 'suspendedTitle',
    text: 'suspendedText',
    step: null, // it is no longer an application
    link: { label: 'contactUs', to: '/contact' },
  },
} as const

/** Shows how the user's seller application is going. */
export const SellerStatusPage = () => {
  const { t } = useLanguage()
  const { vendor, isAdmin, isPending } = useVendor()

  if (isAdmin) return <MessagePage message="noAccess" />
  if (isPending) return null
  if (!vendor) return <Navigate to="/sell" replace />

  const { Icon, title, text, step, link } = CONTENT[vendor.status]

  return (
    <>
      <SampleNotice vendor={vendor} />
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { md: '1fr 1fr' },
          alignItems: 'start',
          gap: 3,
        }}
      >
        <Box sx={cardStyles}>
          {step !== null && <Progress steps={PROGRESS} current={step} />}
          <Icon color="primary" sx={{ mb: 1, fontSize: 40 }} />
          <Typography variant="h1">{t(title)}</Typography>
          <Typography sx={{ mt: 1, color: 'text.secondary' }}>{t(text)}</Typography>
          {vendor.reason && (
            <Box
              sx={{
                mt: 2.5,
                pl: 2,
                borderLeft: 3,
                borderColor: 'error.main',
                overflowWrap: 'anywhere',
              }}
            >
              <Typography sx={{ fontWeight: 600 }}>{t('reason')}</Typography>
              <Typography sx={{ whiteSpace: 'pre-line' }}>{vendor.reason}</Typography>
            </Box>
          )}
          <Button
            component={Link}
            to={link.to}
            variant={vendor.status === 'REJECTED' ? 'contained' : 'outlined'}
            size="large"
            sx={{ mt: 3 }}
          >
            {t(link.label)}
          </Button>
        </Box>
        <Box sx={cardStyles}>
          <Typography variant="h2" sx={{ mb: 2 }}>
            {t('yourDetails')}
          </Typography>
          <ApplicationDetails application={vendor} />
        </Box>
      </Box>
    </>
  )
}
