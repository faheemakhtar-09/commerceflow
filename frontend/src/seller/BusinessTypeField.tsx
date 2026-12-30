import CompanyIcon from '@mui/icons-material/ApartmentOutlined'
import PartnershipIcon from '@mui/icons-material/HandshakeOutlined'
import IndividualIcon from '@mui/icons-material/PersonOutlined'
import ProprietorshipIcon from '@mui/icons-material/StorefrontOutlined'
import Box from '@mui/material/Box'
import FormHelperText from '@mui/material/FormHelperText'
import { alpha } from '@mui/material/styles'
import { useId } from 'react'
import type { FieldError, UseFormRegisterReturn } from 'react-hook-form'
import { BUSINESS_TYPES } from '../api/vendors'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'

const CONTENT = {
  INDIVIDUAL: { Icon: IndividualIcon, text: 'INDIVIDUAL_TEXT' },
  PROPRIETORSHIP: { Icon: ProprietorshipIcon, text: 'PROPRIETORSHIP_TEXT' },
  PARTNERSHIP: { Icon: PartnershipIcon, text: 'PARTNERSHIP_TEXT' },
  COMPANY: { Icon: CompanyIcon, text: 'COMPANY_TEXT' },
} as const

interface BusinessTypeFieldProps {
  field: UseFormRegisterReturn
  error: FieldError | undefined
}

/** One large card for each business type. */
export const BusinessTypeField = ({ field, error }: BusinessTypeFieldProps) => {
  const { t } = useLanguage()
  const helpId = useId()

  return (
    <Box
      component="fieldset"
      aria-describedby={error && helpId}
      sx={{ m: 0, mb: 2.5, p: 0, border: 0, minWidth: 0 }}
    >
      <Box
        component="legend"
        sx={{ mb: 1, p: 0, fontWeight: 500 }}
      >
        {t('businessType')}
      </Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { sm: '1fr 1fr' },
          gap: 1.5,
        }}
      >
        {BUSINESS_TYPES.map((type) => {
          const { Icon, text } = CONTENT[type]
          return (
            <Box
              component="label"
              key={type}
              sx={(theme) => ({
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: 1.75,
                px: 2,
                py: 1.5,
                border: 1,
                borderColor: error ? 'error.main' : 'divider',
                borderRadius: 1,
                cursor: 'pointer',
                transition: 'border-color 150ms, background-color 150ms',
                '&:hover': { borderColor: 'primary.main' },
                '&:has(:checked)': {
                  // Looks like a thicker border, but moves nothing.
                  boxShadow: `inset 0 0 0 1px ${theme.palette.primary.main}`,
                  borderColor: 'primary.main',
                  bgcolor: alpha(theme.palette.primary.main, 0.06),
                },
                '&:has(:focus-visible)': {
                  boxShadow: `0 0 0 4px ${alpha(theme.palette.primary.main, 0.3)}`,
                },
                // Invisible, but still used by the keyboard and screen readers.
                '& input': { position: 'absolute', opacity: 0 },
              })}
            >
              <input {...field} type="radio" value={type} />
              <Icon color="primary" />
              <span>
                <Box component="span" sx={{ display: 'block', fontWeight: 500 }}>
                  {t(type)}
                </Box>
                <Box component="span" sx={{ color: 'text.secondary', fontSize: '0.875rem' }}>
                  {t(text)}
                </Box>
              </span>
            </Box>
          )
        })}
      </Box>
      {error && (
        <FormHelperText id={helpId} error sx={{ mx: 0, fontSize: '0.9rem' }}>
          {t(error.message as MessageKey)}
        </FormHelperText>
      )}
    </Box>
  )
}
