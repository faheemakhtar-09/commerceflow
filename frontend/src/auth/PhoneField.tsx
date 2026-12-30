import InputAdornment from '@mui/material/InputAdornment'
import type { ComponentProps } from 'react'
import { FormField } from '../components/FormField'

type PhoneFieldProps = Omit<ComponentProps<typeof FormField>, 'label'>

/** An Indian mobile number. Use with {...register('phone')}. */
export const PhoneField = (props: PhoneFieldProps) => (
  <FormField
    {...props}
    label="mobile"
    type="tel"
    autoComplete="tel"
    placeholder="98765 43210"
    startAdornment={
      <InputAdornment
        position="start"
        disableTypography
        sx={{ pr: 1.5, borderRight: 1, borderColor: 'divider' }}
      >
        +91
      </InputAdornment>
    }
  />
)
