import ApprovedIcon from '@mui/icons-material/CheckCircleOutlined'
import RejectedIcon from '@mui/icons-material/EditOutlined'
import PendingIcon from '@mui/icons-material/HourglassTopOutlined'
import SuspendedIcon from '@mui/icons-material/PauseCircleOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { alpha } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { Link, Navigate } from 'react-router'
import { useLanguage } from '../../i18n/language-context'
import { ApplicationDetails } from '../../seller/ApplicationDetails'
import { cardStyles } from '../../seller/panel-styles'
import { Progress } from '../../seller/Progress'
import { SampleNotice } from '../../seller/SampleNotice'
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
    <Box sx={{ maxWidth: 720, mx: 'auto' }}>
      <SampleNotice vendor={vendor} />
      <Box sx={cardStyles}>
        {step !== null && <Progress steps={PROGRESS} current={step} />}
        <Box
          sx={(theme) => ({
            display: 'grid',
            placeItems: 'center',
            width: 64,
            height: 64,
            mb: 2,
            borderRadius: '20px',
            color: 'primary.main',
            bgcolor: alpha(theme.palette.primary.main, 0.14),
          })}
        >
          <Icon fontSize="large" />
        </Box>
        <Typography
          variant="h1"
          sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, letterSpacing: '-0.02em' }}
        >
          {t(title)}
        </Typography>
        <Typography sx={{ mt: 1, color: 'text.secondary' }}>{t(text)}</Typography>
        {vendor.reason && (
          <Box
            sx={{
              mt: 2.5,
              p: 2,
              borderLeft: 4,
              borderColor: 'error.main',
              borderRadius: '8px',
              bgcolor: 'background.section',
            }}
          >
            <Typography sx={{ fontWeight: 600 }}>{t('reason')}</Typography>
            <Typography>{vendor.reason}</Typography>
          </Box>
        )}
        <Button
          component={Link}
          to={link.to}
          variant={vendor.status === 'REJECTED' ? 'contained' : 'outlined'}
          size="large"
          sx={{ mt: 3, px: 4 }}
        >
          {t(link.label)}
        </Button>
      </Box>
      <Box sx={[cardStyles, { mt: 2 }]}>
        <Typography variant="h2" sx={{ mb: 2 }}>
          {t('yourDetails')}
        </Typography>
        <ApplicationDetails application={vendor} />
      </Box>
    </Box>
  )
}
