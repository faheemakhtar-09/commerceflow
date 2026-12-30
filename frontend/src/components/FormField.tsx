import FormHelperText from '@mui/material/FormHelperText'
import InputLabel from '@mui/material/InputLabel'
import OutlinedInput, {
  type OutlinedInputProps,
} from '@mui/material/OutlinedInput'
import Box from '@mui/material/Box'
import { useId, type Ref } from 'react'
import type { FieldError } from 'react-hook-form'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'

interface FormFieldProps extends Omit<OutlinedInputProps, 'error' | 'ref'> {
  label: MessageKey
  hint?: MessageKey
  error: FieldError | undefined
  ref: Ref<HTMLInputElement>
}

/** Use with {...register('name')} from react-hook-form. */
export const FormField = ({
  label,
  hint,
  error,
  ref,
  ...inputProps
}: FormFieldProps) => {
  const { t } = useLanguage()
  const id = useId()
  const help = error ? (error.message as MessageKey) : hint

  return (
    <Box sx={{ mb: 2.5 }}>
      <InputLabel
        htmlFor={id}
        sx={{ mb: 1, color: 'text.primary', fontWeight: 500 }}
      >
        {t(label)}
      </InputLabel>
      <OutlinedInput
        {...inputProps}
        id={id}
        inputRef={ref}
        fullWidth
        error={error !== undefined}
        aria-describedby={help ? `${id}-help` : undefined}
      />
      {help && (
        <FormHelperText
          id={`${id}-help`}
          error={error !== undefined}
          sx={{ mx: 0, fontSize: '0.9rem' }}
        >
          {t(help)}
        </FormHelperText>
      )}
    </Box>
  )
}
