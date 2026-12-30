import Box from '@mui/material/Box'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { login, sendEmailCode, type Credentials } from '../../api/auth'
import { ApiError } from '../../api/errors'
import { AuthForm } from '../../auth/AuthForm'
import { AuthLink } from '../../auth/AuthLink'
import { MethodTabs } from '../../auth/MethodTabs'
import { FormField } from '../../components/FormField'
import { loginSchema } from '../../auth/schemas'
import { zodForm } from '../../components/zod-form'
import { useAuthActions } from '../../auth/use-auth'
import { VerifyEmailForm } from '../../auth/VerifyEmailForm'
import { useLanguage } from '../../i18n/language-context'

export const EmailLoginPage = () => {
  const { t } = useLanguage()
  const { startSession } = useAuthActions()
  const [codeStep, setCodeStep] = useState<{ waitSeconds: number } | null>(null)
  const { register, handleSubmit, formState } = useForm({
    resolver: zodForm(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const submit = useMutation({
    mutationFn: async (credentials: Credentials) => {
      try {
        await startSession(await login(credentials))
      } catch (error) {
        // Registered earlier, but never entered the code.
        if (!(error instanceof ApiError && error.code === 'EMAIL_NOT_VERIFIED')) {
          throw error
        }
        setCodeStep({
          waitSeconds: await sendEmailCode(
            credentials.email,
            'EMAIL_VERIFICATION',
          ),
        })
      }
    },
  })

  if (codeStep) {
    return (
      <VerifyEmailForm
        credentials={submit.variables!}
        waitSeconds={codeStep.waitSeconds}
        onChange={() => setCodeStep(null)}
      />
    )
  }

  return (
    <AuthForm
      title="loginTitle"
      tabs={<MethodTabs page="/login" />}
      submitLabel="login"
      loading={submit.isPending}
      onSubmit={handleSubmit((credentials) => submit.mutate(credentials))}
      footer={
        <Box sx={{ textAlign: 'center' }}>
          {t('newHere')} <AuthLink to="/register/email" label="createAccount" />
        </Box>
      }
    >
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
        error={formState.errors.password}
        type="password"
        autoComplete="current-password"
      />
      <Box sx={{ mb: 2 }}>
        <AuthLink to="/forgot-password" label="forgot" />
      </Box>
    </AuthForm>
  )
}
