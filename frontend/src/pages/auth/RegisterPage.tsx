import Box from '@mui/material/Box'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { sendPhoneCode } from '../../api/auth'
import { AuthForm } from '../../auth/AuthForm'
import { AuthLink } from '../../auth/AuthLink'
import { MethodTabs } from '../../auth/MethodTabs'
import { PhoneCodeForm } from '../../auth/PhoneCodeForm'
import { PhoneField } from '../../auth/PhoneField'
import { phoneRegisterSchema } from '../../auth/schemas'
import { FormField } from '../../components/FormField'
import { zodForm } from '../../components/zod-form'
import { useLanguage } from '../../i18n/language-context'

/** Creates a customer account with a mobile number. */
export const RegisterPage = () => {
  const { t } = useLanguage()
  const [codeStep, setCodeStep] = useState<{ waitSeconds: number } | null>(null)
  const { register, handleSubmit, formState, getValues } = useForm({
    resolver: zodForm(phoneRegisterSchema),
    defaultValues: { name: '', phone: '' },
  })
  const send = useMutation({
    mutationFn: sendPhoneCode,
    onSuccess: (waitSeconds) => setCodeStep({ waitSeconds }),
  })

  if (codeStep) {
    return (
      <PhoneCodeForm
        phone={send.variables!}
        name={getValues('name').trim()}
        waitSeconds={codeStep.waitSeconds}
        onChange={() => setCodeStep(null)}
      />
    )
  }

  return (
    <AuthForm
      title="createAccount"
      text={t('loginText')}
      tabs={<MethodTabs page="/register" />}
      submitLabel="sendCode"
      loading={send.isPending}
      onSubmit={handleSubmit(({ phone }) => send.mutate(`+91${phone}`))}
      footer={
        <Box sx={{ textAlign: 'center' }}>
          {t('haveAccount')} <AuthLink to="/login" label="login" />
        </Box>
      }
    >
      <FormField
        {...register('name')}
        label="name"
        error={formState.errors.name}
        autoComplete="name"
      />
      <PhoneField {...register('phone')} error={formState.errors.phone} />
    </AuthForm>
  )
}
