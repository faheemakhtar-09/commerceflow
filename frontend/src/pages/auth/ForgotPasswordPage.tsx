import Box from '@mui/material/Box'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'
import {
  resetPassword,
  sendEmailCode,
  verifyPasswordReset,
} from '../../api/auth'
import { AuthForm } from '../../auth/AuthForm'
import { AuthLink } from '../../auth/AuthLink'
import { CodeForm } from '../../auth/CodeForm'
import { FormField } from '../../components/FormField'
import { emailSchema, newPasswordSchema } from '../../auth/schemas'
import { zodForm } from '../../components/zod-form'
import { useReturnPath } from '../../auth/use-return-path'
import { useLanguage } from '../../i18n/language-context'

type Step =
  | { name: 'email' }
  | { name: 'code'; email: string; waitSeconds: number }
  | { name: 'password'; resetToken: string }

const NewPasswordForm = ({ resetToken }: { resetToken: string }) => {
  const navigate = useNavigate()
  const from = useReturnPath()
  const { register, handleSubmit, formState } = useForm({
    resolver: zodForm(newPasswordSchema),
    defaultValues: { password: '' },
  })
  const save = useMutation({
    mutationFn: (password: string) => resetPassword(resetToken, password),
    meta: { success: 'passwordSaved' },
    onSuccess: () => navigate('/login/email', { state: { from } }),
  })

  return (
    <AuthForm
      title="newPasswordTitle"
      submitLabel="savePassword"
      loading={save.isPending}
      onSubmit={handleSubmit(({ password }) => save.mutate(password))}
    >
      <FormField
        {...register('password')}
        label="newPassword"
        hint="passwordHint"
        error={formState.errors.password}
        type="password"
        autoFocus
        autoComplete="new-password"
      />
    </AuthForm>
  )
}

export const ForgotPasswordPage = () => {
  const { t } = useLanguage()
  const [step, setStep] = useState<Step>({ name: 'email' })
  const { register, handleSubmit, formState } = useForm({
    resolver: zodForm(emailSchema),
    defaultValues: { email: '' },
  })
  const send = useMutation({
    mutationFn: (email: string) => sendEmailCode(email, 'PASSWORD_RESET'),
    onSuccess: (waitSeconds, email) =>
      setStep({ name: 'code', email, waitSeconds }),
  })

  if (step.name === 'password') {
    return <NewPasswordForm resetToken={step.resetToken} />
  }

  if (step.name === 'code') {
    const { email, waitSeconds } = step
    return (
      <CodeForm
        sentTo={email}
        waitSeconds={waitSeconds}
        onVerify={async (otp) => {
          const resetToken = await verifyPasswordReset(email, otp)
          setStep({ name: 'password', resetToken })
        }}
        onResend={() => sendEmailCode(email, 'PASSWORD_RESET')}
        onChange={() => setStep({ name: 'email' })}
      />
    )
  }

  return (
    <AuthForm
      title="forgotTitle"
      text={t('forgotText')}
      submitLabel="sendCode"
      loading={send.isPending}
      onSubmit={handleSubmit(({ email }) => send.mutate(email))}
      footer={
        <Box sx={{ textAlign: 'center' }}>
          <AuthLink to="/login/email" label="emailLoginTitle" />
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
    </AuthForm>
  )
}
