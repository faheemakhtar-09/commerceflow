import Button from '@mui/material/Button'
import Box from '@mui/material/Box'
import { useMutation } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { useLanguage } from '../i18n/language-context'
import { AuthForm } from './AuthForm'
import { CodeField } from './CodeField'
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
  const { register, handleSubmit, formState, reset, setFocus, control } = useForm({
    resolver: zodForm(codeSchema),
    defaultValues: { otp: '' },
  })
  const code = useWatch({ control, name: 'otp' })
  const verify = useMutation({ mutationFn: onVerify })
  const resend = useMutation({
    mutationFn: onResend,
    meta: { success: 'codeSent' },
    onSuccess: (seconds) => {
      setSecondsLeft(seconds)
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
      onSubmit={handleSubmit(({ otp }) => verify.mutate(otp))}
      footer={
        <Button
          fullWidth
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
      <CodeField
        {...register('otp')}
        code={code}
        error={formState.errors.otp}
        autoFocus
      />
    </AuthForm>
  )
}
