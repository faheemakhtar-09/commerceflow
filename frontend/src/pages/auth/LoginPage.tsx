import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Divider from '@mui/material/Divider'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { sendPhoneCode } from '../../api/auth'
import { AuthForm } from '../../auth/AuthForm'
import { AuthLink } from '../../auth/AuthLink'
import { MethodTabs } from '../../auth/MethodTabs'
import { PhoneCodeForm } from '../../auth/PhoneCodeForm'
import { PhoneField } from '../../auth/PhoneField'
import { phoneSchema } from '../../auth/schemas'
import { zodForm } from '../../components/zod-form'
import { useLanguage } from '../../i18n/language-context'

export const LoginPage = () => {
  const { t } = useLanguage()
  const [codeStep, setCodeStep] = useState<{ waitSeconds: number } | null>(null)
  const { register, handleSubmit, formState } = useForm({
    resolver: zodForm(phoneSchema),
    defaultValues: { phone: '' },
  })
  const send = useMutation({
    mutationFn: sendPhoneCode,
    onSuccess: (waitSeconds) => setCodeStep({ waitSeconds }),
  })

  if (codeStep) {
    return (
      <PhoneCodeForm
        phone={send.variables!}
        waitSeconds={codeStep.waitSeconds}
        onChange={() => setCodeStep(null)}
      />
    )
  }

  return (
    <AuthForm
      title="loginTitle"
      text={t('loginText')}
      tabs={<MethodTabs page="/login" />}
      submitLabel="sendCode"
      loading={send.isPending}
      onSubmit={handleSubmit(({ phone }) => send.mutate(`+91${phone}`))}
      footer={
        <>
          <Divider sx={{ my: 2.5, color: 'text.secondary' }}>{t('or')}</Divider>
          <Button
            component={Link}
            to="/"
            variant="text"
            fullWidth
            sx={{ minHeight: 48, color: 'text.primary', bgcolor: 'background.section' }}
          >
            {t('guest')}
          </Button>
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            {t('newHere')} <AuthLink to="/register" label="createAccount" />
          </Box>
        </>
      }
    >
      <PhoneField {...register('phone')} error={formState.errors.phone} />
    </AuthForm>
  )
}
