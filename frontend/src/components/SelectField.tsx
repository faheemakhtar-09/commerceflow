import Box from '@mui/material/Box'
import FormHelperText from '@mui/material/FormHelperText'
import InputLabel from '@mui/material/InputLabel'
import Select, { type SelectProps } from '@mui/material/Select'
import { useId, type Ref } from 'react'
import type { FieldError } from 'react-hook-form'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'

interface SelectFieldProps
  extends Pick<SelectProps, 'name' | 'onChange' | 'onBlur'> {
  label: MessageKey
  options: { value: string; label: string }[]
  error?: FieldError
  ref: Ref<HTMLSelectElement>
}

/** Use with {...register('name')} from react-hook-form. */
export const SelectField = ({
  label,
  options,
  error,
  ref,
  ...selectProps
}: SelectFieldProps) => {
  const { t } = useLanguage()
  const id = useId()

  return (
    <Box sx={{ mb: 2.5 }}>
      <InputLabel
        htmlFor={id}
        sx={{ mb: 1, color: 'text.primary', fontWeight: 500 }}
      >
        {t(label)}
      </InputLabel>
      <Select
        {...selectProps}
        native
        fullWidth
        error={error !== undefined}
        inputRef={ref}
        inputProps={{ id, 'aria-describedby': error && `${id}-help` }}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
      {error && (
        <FormHelperText
          id={`${id}-help`}
          error
          sx={{ mx: 0, fontSize: '0.9rem' }}
        >
          {t(error.message as MessageKey)}
        </FormHelperText>
      )}
    </Box>
  )
}
