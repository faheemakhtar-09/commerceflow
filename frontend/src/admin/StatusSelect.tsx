import Select from '@mui/material/Select'
import { useLanguage } from '../i18n/language-context'

interface StatusSelectProps<S extends string> {
  value: S
  options: readonly S[]
  /** Tells screen readers which row this belongs to. */
  itemName: string
  disabled?: boolean
  onChange: (status: S) => void
}

export const StatusSelect = <
  S extends 'DRAFT' | 'ACTIVE' | 'INACTIVE' | 'SUSPENDED',
>({
  value,
  options,
  itemName,
  disabled,
  onChange,
}: StatusSelectProps<S>) => {
  const { t } = useLanguage()

  return (
    <Select
      native
      size="small"
      value={value}
      disabled={disabled}
      inputProps={{ 'aria-label': `${t('status')}: ${itemName}` }}
      onChange={(event) => onChange(event.target.value as S)}
      sx={{ minWidth: 124, fontSize: '0.9rem' }}
    >
      {options.map((status) => (
        <option key={status} value={status}>
          {t(status)}
        </option>
      ))}
    </Select>
  )
}
