import Chip from '@mui/material/Chip'
import type { VendorStatus } from '../api/vendors'
import { useLanguage } from '../i18n/language-context'

const COLORS = {
  PENDING: 'warning',
  APPROVED: 'success',
  REJECTED: 'error',
  SUSPENDED: 'default',
} as const

export const SellerStatus = ({ status }: { status: VendorStatus }) => {
  const { t } = useLanguage()
  return <Chip size="small" color={COLORS[status]} label={t(status)} />
}
