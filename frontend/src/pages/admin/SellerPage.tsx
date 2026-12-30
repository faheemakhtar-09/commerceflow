import BackIcon from '@mui/icons-material/ArrowBack'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Skeleton from '@mui/material/Skeleton'
import Typography from '@mui/material/Typography'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { AdminSampleNotice } from '../../admin/AdminSampleNotice'
import { ConfirmDialog } from '../../admin/ConfirmDialog'
import { ErrorAlert } from '../../admin/ErrorAlert'
import { RejectForm } from '../../admin/RejectForm'
import { SELLERS_KEY } from '../../admin/sellers-key'
import { SellerStatus } from '../../admin/SellerStatus'
import { useFormat } from '../../admin/use-format'
import { getVendor, setVendorStatus, type VendorStatus } from '../../api/vendors'
import { useLanguage } from '../../i18n/language-context'
import { ApplicationDetails } from '../../seller/ApplicationDetails'

const ACTIONS = {
  approve: {
    status: 'APPROVED',
    title: 'approveTitle',
    text: 'approveText',
    success: 'sellerApproved',
  },
  suspend: {
    status: 'SUSPENDED',
    title: 'suspendTitle',
    text: 'suspendText',
    success: 'sellerSuspended',
  },
  reopen: {
    status: 'APPROVED',
    title: 'reopenTitle',
    text: 'reopenText',
    success: 'sellerReopened',
  },
} as const

type Action = keyof typeof ACTIONS | 'reject'

/** What the admin can do. The first one is the main button. */
const ACTIONS_BY_STATUS: Record<VendorStatus, Action[]> = {
  PENDING: ['approve', 'reject'],
  APPROVED: ['suspend'],
  REJECTED: [],
  SUSPENDED: ['reopen'],
}

/** One seller's application, with the buttons to decide about it. */
export const SellerPage = () => {
  const { t } = useLanguage()
  const { formatDate } = useFormat()
  const id = useParams().id!
  const queryClient = useQueryClient()
  const [action, setAction] = useState<Action | null>(null)

  const { data: seller, error, refetch } = useQuery({
    queryKey: [...SELLERS_KEY, id],
    queryFn: () => getVendor(id),
  })

  const setStatus = async (status: VendorStatus, reason?: string) => {
    await setVendorStatus(id, status, reason)
    await queryClient.invalidateQueries({ queryKey: SELLERS_KEY })
  }
  const close = () => setAction(null)

  return (
    <Box sx={{ maxWidth: 860 }}>
      <Button
        component={Link}
        to="/admin/sellers"
        startIcon={<BackIcon />}
        sx={{ mb: 1.5, color: 'text.primary' }}
      >
        {t('allSellers')}
      </Button>
      <AdminSampleNotice />
      {!seller && <ErrorAlert error={error} onRetry={refetch} />}
      {!seller && !error && <Skeleton variant="rounded" height={320} />}

      {seller && (
        <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 3 }}>
            <Box sx={{ mr: 'auto', minWidth: 0 }}>
              <Typography
                variant="h2"
                component="h1"
                sx={{ mb: 1, overflowWrap: 'anywhere' }}
              >
                {seller.shopName}
              </Typography>
              <SellerStatus status={seller.status} />
              <Box
                component="span"
                sx={{ ml: 1.5, color: 'text.secondary', fontSize: '0.9rem' }}
              >
                {t('sentOn')} {formatDate(seller.createdAt)}
              </Box>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
              {ACTIONS_BY_STATUS[seller.status].map((name, index) => (
                <Button
                  key={name}
                  variant={index === 0 ? 'contained' : 'outlined'}
                  onClick={() => setAction(name)}
                >
                  {t(name)}
                </Button>
              ))}
            </Box>
          </Box>

          {seller.reason && (
            <Box
              sx={{
                mb: 3,
                p: 2,
                borderLeft: 4,
                borderColor: 'error.main',
                bgcolor: 'background.section',
              }}
            >
              <Typography sx={{ fontWeight: 600 }}>{t('reason')}</Typography>
              <Typography sx={{ overflowWrap: 'anywhere', whiteSpace: 'pre-line' }}>
                {seller.reason}
              </Typography>
              <Typography sx={{ mt: 1, color: 'text.secondary' }}>
                {t('waitingForSeller')}
              </Typography>
            </Box>
          )}
          <ApplicationDetails application={seller} />
        </Paper>
      )}

      {seller && action === 'reject' && (
        <RejectForm
          shopName={seller.shopName}
          onReject={(reason) => setStatus('REJECTED', reason)}
          onClose={close}
        />
      )}
      {seller && action && action !== 'reject' && (
        <ConfirmDialog
          title={ACTIONS[action].title}
          text={ACTIONS[action].text}
          success={ACTIONS[action].success}
          confirmLabel={action}
          itemName={seller.shopName}
          onConfirm={() => setStatus(ACTIONS[action].status)}
          onClose={close}
        />
      )}
    </Box>
  )
}
