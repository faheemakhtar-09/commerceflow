import CashIcon from '@mui/icons-material/PaymentsOutlined'
import DeliveryIcon from '@mui/icons-material/LocalShippingOutlined'
import ReturnsIcon from '@mui/icons-material/Autorenew'
import BillIcon from '@mui/icons-material/VerifiedUserOutlined'
import Box from '@mui/material/Box'
import { useLanguage } from '../i18n/language-context'
import { onPicture } from './styles'

const SERVICES = [
  { Icon: DeliveryIcon, color: '#dce9f5', title: 'freeDelivery', text: 'freeDeliveryText' },
  { Icon: CashIcon, color: '#e2efdf', title: 'cashOnDelivery', text: 'cashOnDeliveryText' },
  { Icon: ReturnsIcon, color: '#fde6d3', title: 'easyReturns', text: 'easyReturnsText' },
  { Icon: BillIcon, color: '#e6e1f7', title: 'gstBill', text: 'gstBillText' },
] as const

export const ServiceStrip = () => {
  const { t } = useLanguage()

  return (
    <Box
      component="ul"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' },
        gap: 2.5,
        m: 0,
        mt: 2.5,
        px: { xs: 2.5, md: 3.5 },
        py: 2.5,
        border: 1,
        borderColor: 'divider',
        borderRadius: '14px',
        listStyle: 'none',
      }}
    >
      {SERVICES.map(({ Icon, color, title, text }) => (
        <Box
          component="li"
          key={title}
          sx={{ display: 'flex', alignItems: 'center', gap: 2, fontSize: '0.95rem' }}
        >
          <Box
            sx={{
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
              width: 48,
              height: 48,
              borderRadius: '50%',
              bgcolor: color,
              color: onPicture.text,
            }}
          >
            <Icon />
          </Box>
          <div>
            <Box sx={{ fontWeight: 600 }}>{t(title)}</Box>
            <Box sx={{ color: 'text.secondary' }}>{t(text)}</Box>
          </div>
        </Box>
      ))}
    </Box>
  )
}
