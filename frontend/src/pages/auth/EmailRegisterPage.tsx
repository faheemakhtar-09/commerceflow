import Box from '@mui/material/Box'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import {
  register as registerUser,
  sendEmailCode,
  type Credentials,
} from '../../api/auth'
import { AuthForm } from '../../auth/AuthForm'
import { AuthLink } from '../../auth/AuthLink'
import { MethodTabs } from '../../auth/MethodTabs'
import { FormField } from '../../components/FormField'
import { registerSchema } from '../../auth/schemas'
import { zodForm } from '../../components/zod-form'
import { VerifyEmailForm } from '../../auth/VerifyEmailForm'
import { useLanguage } from '../../i18n/language-context'

/** Creates a customer account with an email and password. */
export const EmailRegisterPage = () => {
  const { t } = useLanguage()
  const [codeStep, setCodeStep] = useState<{ waitSeconds: number } | null>(null)
  const { register, handleSubmit, formState } = useForm({
    resolver: zodForm(registerSchema),
    defaultValues: { name: '', email: '', password: '' },
  })

  const submit = useMutation({
    mutationFn: async (values: Credentials & { name: string }) => {
      await registerUser(values)
      return sendEmailCode(values.email, 'EMAIL_VERIFICATION')
    },
    onSuccess: (waitSeconds) => setCodeStep({ waitSeconds }),
  })

  if (codeStep) {
    const { email, password } = submit.variables!
    return (
      <VerifyEmailForm
        credentials={{ email, password }}
        waitSeconds={codeStep.waitSeconds}
        onChange={() => setCodeStep(null)}
      />
    )
  }

  return (
    <AuthForm
      title="createAccount"
      tabs={<MethodTabs page="/register" />}
      submitLabel="createAccount"
      loading={submit.isPending}
      onSubmit={handleSubmit((values) => submit.mutate(values))}
      footer={
        <Box sx={{ textAlign: 'center' }}>
          {t('haveAccount')} <AuthLink to="/login/email" label="login" />
        </Box>
      }
    >
      <FormField
        {...register('name')}
        label="name"
        error={formState.errors.name}
        autoComplete="name"
      />
      <FormField
        {...register('email')}
        label="email"
        error={formState.errors.email}
        type="email"
        autoComplete="email"
      />
      <FormField
        {...register('password')}
        label="password"
        hint="passwordHint"
        error={formState.errors.password}
        type="password"
        autoComplete="new-password"
      />
    </AuthForm>
  )
}
