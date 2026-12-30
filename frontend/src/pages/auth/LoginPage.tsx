import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Divider from '@mui/material/Divider'
import FormControlLabel from '@mui/material/FormControlLabel'
import InputAdornment from '@mui/material/InputAdornment'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { sendPhoneCode, verifyPhone } from '../../api/auth'
import { AuthForm } from '../../auth/AuthForm'
import { CodeForm } from '../../auth/CodeForm'
import { FormField } from '../../components/FormField'
import { phoneSchema } from '../../auth/schemas'
import { zodForm } from '../../components/zod-form'
import { useAuthActions } from '../../auth/use-auth'
import { useReturnPath } from '../../auth/use-return-path'
import { useLanguage } from '../../i18n/language-context'

const otherOptionStyles = {
  minHeight: 48,
  borderColor: 'text.secondary',
  color: 'text.primary',
}

export const LoginPage = () => {
  const { t } = useLanguage()
  const from = useReturnPath()
  const { startSession } = useAuthActions()
  const [codeStep, setCodeStep] = useState<{ waitSeconds: number } | null>(null)
  const { register, handleSubmit, formState, getValues } = useForm({
    resolver: zodForm(phoneSchema),
    defaultValues: { phone: '', whatsappUpdates: false },
  })
  const send = useMutation({
    mutationFn: sendPhoneCode,
    onSuccess: (waitSeconds) => setCodeStep({ waitSeconds }),
  })

  if (codeStep) {
    const phone = send.variables!
    return (
      <CodeForm
        sentTo={phone.replace(/^(\+91)(\d{5})/, '$1 $2 ')}
        waitSeconds={codeStep.waitSeconds}
        onVerify={async (otp) => {
          const { whatsappUpdates } = getValues()
          await startSession(await verifyPhone({ phone, otp, whatsappUpdates }))
        }}
        onResend={() => sendPhoneCode(phone)}
        onChange={() => setCodeStep(null)}
      />
    )
  }

  return (
    <AuthForm
      title="loginTitle"
      text={t('loginText')}
      submitLabel="sendCode"
      loading={send.isPending}
      error={send.error}
      onSubmit={handleSubmit(({ phone }) => send.mutate(`+91${phone}`))}
      footer={
        <>
          <FormControlLabel
            control={<Checkbox {...register('whatsappUpdates')} defaultChecked={getValues('whatsappUpdates')} />}
            label={t('whatsapp')}
          />
          <Divider sx={{ my: 2.5, color: 'text.secondary' }}>{t('or')}</Divider>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
            <Button
              component={Link}
              to="/login/email"
              state={{ from }}
              variant="outlined"
              sx={otherOptionStyles}
            >
              {t('useEmail')}
            </Button>
            <Button
              component={Link}
              to="/"
              variant="outlined"
              sx={otherOptionStyles}
            >
              {t('guest')}
            </Button>
          </Box>
        </>
      }
    >
      <FormField
        {...register('phone')}
        label="mobile"
        error={formState.errors.phone}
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
    </AuthForm>
  )
}
