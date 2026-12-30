import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import { useMutation } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useLanguage } from '../i18n/language-context'
import { AuthForm } from './AuthForm'
import { FormField } from '../components/FormField'
import { codeSchema } from './schemas'
import { zodForm } from '../components/zod-form'

interface CodeFormProps {
  /** The phone number or email, as shown to the user. */
  sentTo: string
  /** Seconds to wait before a new code can be sent. */
  waitSeconds: number
  onVerify: (otp: string) => Promise<void>
  /** Sends a new code and returns the seconds to wait. */
  onResend: () => Promise<number>
  /** Goes back to change the phone number or email. */
  onChange: () => void
}

export const CodeForm = ({
  sentTo,
  waitSeconds,
  onVerify,
  onResend,
  onChange,
}: CodeFormProps) => {
  const { t } = useLanguage()
  const [secondsLeft, setSecondsLeft] = useState(waitSeconds)
  const { register, handleSubmit, formState, reset, setFocus } = useForm({
    resolver: zodForm(codeSchema),
    defaultValues: { otp: '' },
  })
  const verify = useMutation({ mutationFn: onVerify })
  const resend = useMutation({
    mutationFn: onResend,
    onSuccess: (seconds) => {
      setSecondsLeft(seconds)
      verify.reset()
      reset()
      setFocus('otp')
    },
  })

  useEffect(() => {
    if (secondsLeft <= 0) return
    const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000)
    return () => clearTimeout(timer)
  }, [secondsLeft])

  return (
    <AuthForm
      title="codeTitle"
      text={
        <>
          {t('codeSentTo')}{' '}
          <Box component="strong" sx={{ color: 'text.primary', overflowWrap: 'anywhere' }}>
            {sentTo}
          </Box>{' '}
          <Button size="small" onClick={onChange} sx={{ color: 'primary.dark' }}>
            {t('change')}
          </Button>
        </>
      }
      submitLabel="verify"
      loading={verify.isPending}
      error={verify.error ?? resend.error}
      onSubmit={handleSubmit(({ otp }) => {
        resend.reset()
        verify.mutate(otp)
      })}
      footer={
        <Button
          disabled={secondsLeft > 0}
          loading={resend.isPending}
          onClick={() => resend.mutate()}
          sx={{ color: 'primary.dark' }}
        >
          {secondsLeft > 0
            ? `${t('resendIn')} ${secondsLeft}${t('seconds')}`
            : t('resend')}
        </Button>
      }
    >
      <FormField
        {...register('otp')}
        label="code"
        error={formState.errors.otp}
        autoFocus
        autoComplete="one-time-code"
        inputProps={{ inputMode: 'numeric', maxLength: 6 }}
        sx={{ '& input': { fontSize: '1.35rem', letterSpacing: '0.35em' } }}
      />
      {resend.isSuccess && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {t('codeSent')}
        </Alert>
      )}
    </AuthForm>
  )
}
