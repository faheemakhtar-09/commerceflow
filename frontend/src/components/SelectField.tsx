import Box from '@mui/material/Box'
import InputLabel from '@mui/material/InputLabel'
import Select, { type SelectProps } from '@mui/material/Select'
import { useId, type Ref } from 'react'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'

interface SelectFieldProps
  extends Pick<SelectProps, 'name' | 'onChange' | 'onBlur'> {
  label: MessageKey
  options: { value: string; label: string }[]
  ref: Ref<HTMLSelectElement>
}

/** Use with {...register('name')} from react-hook-form. */
export const SelectField = ({
  label,
  options,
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
      <Select {...selectProps} native fullWidth inputRef={ref} inputProps={{ id }}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    </Box>
  )
}
