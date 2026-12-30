import PlaceIcon from '@mui/icons-material/PlaceOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import TextField from '@mui/material/TextField'
import { useState, type SubmitEvent } from 'react'
import { useLanguage } from '../i18n/language-context'
import { useSavedState } from './use-saved-state'

interface Location {
  city: string
  pin: string
}

const isLocation = (value: unknown): value is Location | null =>
  value === null ||
  (typeof value === 'object' &&
    'city' in value &&
    typeof value.city === 'string' &&
    'pin' in value &&
    typeof value.pin === 'string')

export const DeliveryLocation = () => {
  const { t } = useLanguage()
  const [location, setLocation] = useSavedState<Location | null>(
    'delivery-location',
    null,
    isLocation,
  )
  const [open, setOpen] = useState(false)
  const [pinInvalid, setPinInvalid] = useState(false)

  const close = () => {
    setOpen(false)
    setPinInvalid(false)
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const pin = String(data.get('pin')).trim()
    // Indian PIN codes have 6 digits and never start with 0.
    if (!/^[1-9]\d{5}$/.test(pin)) {
      setPinInvalid(true)
      return
    }
    setLocation({ city: String(data.get('city')).trim(), pin })
    close()
  }

  return (
    <>
      <ButtonBase
        onClick={() => setOpen(true)}
        sx={{ gap: 1.5, borderRadius: 1, textAlign: 'left', font: 'inherit' }}
      >
        <PlaceIcon sx={{ color: 'primary.main' }} />
        <Box component="span" sx={{ lineHeight: 1.3, fontSize: '0.95rem' }}>
          {t('deliverTo')}
          <Box
            component="span"
            sx={{
              display: 'block',
              fontWeight: 600,
              maxWidth: 180,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {location ? `${location.city} ${location.pin}`.trim() : t('addPin')}
          </Box>
        </Box>
      </ButtonBase>

      <Dialog
        open={open}
        onClose={close}
        fullWidth
        maxWidth="xs"
        aria-labelledby="delivery-title"
      >
        <form onSubmit={handleSubmit} noValidate>
          <DialogTitle id="delivery-title">{t('chooseLocation')}</DialogTitle>
          <DialogContent>
            <TextField
              name="pin"
              label={t('pin')}
              defaultValue={location?.pin}
              error={pinInvalid}
              helperText={pinInvalid ? t('pinError') : ' '}
              slotProps={{ htmlInput: { inputMode: 'numeric', maxLength: 6 } }}
              autoComplete="postal-code"
              autoFocus
              fullWidth
              margin="dense"
            />
            <TextField
              name="city"
              label={t('city')}
              defaultValue={location?.city}
              slotProps={{ htmlInput: { maxLength: 60 } }}
              autoComplete="address-level2"
              fullWidth
              margin="dense"
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={close}>{t('cancel')}</Button>
            <Button type="submit" variant="contained">
              {t('save')}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  )
}
