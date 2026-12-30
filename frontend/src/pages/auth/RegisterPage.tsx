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
import { FormField } from '../../components/FormField'
import { registerSchema } from '../../auth/schemas'
import { zodForm } from '../../components/zod-form'
import { VerifyEmailForm } from '../../auth/VerifyEmailForm'
import { useLanguage } from '../../i18n/language-context'

export const RegisterPage = () => {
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
      submitLabel="createAccount"
      loading={submit.isPending}
      error={submit.error}
      onSubmit={handleSubmit((values) => submit.mutate(values))}
      footer={
        <>
          {t('haveAccount')} <AuthLink to="/login/email" label="login" />
        </>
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
