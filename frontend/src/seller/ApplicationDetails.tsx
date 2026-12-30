import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import type { VendorApplication } from '../api/vendors'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'
import { STEPS } from './schema'
import { STATES } from './states'

const LABELS: Record<keyof VendorApplication, MessageKey> = {
  shopName: 'shopName',
  ownerName: 'ownerName',
  businessType: 'businessType',
  description: 'shopDescription',
  phone: 'mobile',
  email: 'email',
  address: 'pickupAddress',
  city: 'city',
  state: 'state',
  pin: 'pin',
  gstNumber: 'gstNumber',
  panNumber: 'panNumber',
}

interface ApplicationDetailsProps {
  application: VendorApplication
  /** How many steps of the form to show. */
  steps?: number
  /** Adds a Change button to each step. */
  onChange?: (step: number) => void
}

/** The answers in the application, grouped like the form. */
export const ApplicationDetails = ({
  application,
  steps = STEPS.length,
  onChange,
}: ApplicationDetailsProps) => {
  const { t, language } = useLanguage()

  const show = (field: keyof VendorApplication) => {
    const value = application[field]
    if (field === 'businessType') return t(application.businessType)
    if (field === 'state' && language === 'hi') return STATES[value] ?? value
    return value
  }

  return STEPS.slice(0, steps).map(({ title, fields }, step) => (
    <Box key={title} sx={{ py: 2, borderTop: 1, borderColor: 'divider' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', minHeight: 36, mb: 1 }}>
        <Typography component="h3" sx={{ mr: 'auto', fontWeight: 600 }}>
          {t(title)}
        </Typography>
        {onChange && (
          <Button
            size="small"
            aria-label={`${t('change')}: ${t(title)}`}
            onClick={() => onChange(step)}
          >
            {t('change')}
          </Button>
        )}
      </Box>
      <Box
        component="dl"
        sx={{
          display: 'grid',
          gridTemplateColumns: { sm: '1fr 1fr' },
          gap: 1.5,
          m: 0,
          '& dt': { color: 'text.secondary', fontSize: '0.875rem' },
          '& dd': { m: 0, overflowWrap: 'anywhere', whiteSpace: 'pre-line' },
        }}
      >
        {fields.map(
          (field) =>
            field !== 'acceptTerms' &&
            application[field] && (
              <div key={field}>
                <dt>{t(LABELS[field])}</dt>
                <dd>{show(field)}</dd>
              </div>
            ),
        )}
      </Box>
    </Box>
  ))
}
