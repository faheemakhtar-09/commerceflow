import type { VendorStatus } from '../api/vendors'
import type { MessageKey } from '../i18n/messages'

/** The seller link in the account menu, by the status of the user's shop. */
export const SELLER_LINKS: Record<
  VendorStatus | 'NONE',
  { label: MessageKey; to: string }
> = {
  NONE: { label: 'becomeSeller', to: '/sell' },
  PENDING: { label: 'sellerPending', to: '/sell/status' },
  REJECTED: { label: 'sellerFix', to: '/sell/status' },
  APPROVED: { label: 'sellerPanel', to: '/sell/status' },
  SUSPENDED: { label: 'sellerPaused', to: '/sell/status' },
}
