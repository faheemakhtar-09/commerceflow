import Box from '@mui/material/Box'
import FormHelperText from '@mui/material/FormHelperText'
import InputLabel from '@mui/material/InputLabel'
import { useId, type ComponentProps } from 'react'
import type { FieldError } from 'react-hook-form'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'

interface CodeFieldProps extends ComponentProps<'input'> {
  /** What has been typed so far. */
  code: string
  error: FieldError | undefined
}

/**
 * Shows a 6 digit code in separate boxes. It is one real input on top of them,
 * so pasting, phone autofill and screen readers work as usual.
 */
export const CodeField = ({ code, error, ...inputProps }: CodeFieldProps) => {
  const { t } = useLanguage()
  const id = useId()

  return (
    <Box sx={{ mb: 2.5 }}>
      <InputLabel
        htmlFor={id}
        sx={{ mb: 1, color: 'text.primary', fontWeight: 500 }}
      >
        {t('code')}
      </InputLabel>
      <Box
        sx={{
          position: 'relative',
          '& input': {
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            width: '100%',
            opacity: 0,
            fontSize: 16, // below this, iPhones zoom into the page
            cursor: 'pointer',
          },
          '& input:focus ~ div > .current': {
            borderColor: 'primary.main',
            bgcolor: 'background.paper',
          },
        }}
      >
        <input
          {...inputProps}
          id={id}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          aria-invalid={error !== undefined}
          aria-describedby={error ? `${id}-help` : undefined}
        />
        <Box
          aria-hidden
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: { xs: 0.75, sm: 1.25 },
          }}
        >
          {Array.from({ length: 6 }, (_, index) => (
            <Box
              key={index}
              className={
                index === Math.min(code.length, 5) ? 'current' : undefined
              }
              sx={{
                display: 'grid',
                placeItems: 'center',
                height: 60,
                border: 1,
                borderColor: error ? 'error.main' : 'divider',
                borderRadius: 1,
                bgcolor: 'background.section',
                fontSize: '1.5rem',
                fontWeight: 600,
              }}
            >
              {code[index]}
            </Box>
          ))}
        </Box>
      </Box>
      {error && (
        <FormHelperText id={`${id}-help`} error sx={{ mx: 0, fontSize: '0.9rem' }}>
          {t(error.message as MessageKey)}
        </FormHelperText>
      )}
    </Box>
  )
}
