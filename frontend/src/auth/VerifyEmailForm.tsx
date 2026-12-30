import { login, sendEmailCode, verifyEmail, type Credentials } from '../api/auth'
import { CodeForm } from './CodeForm'
import { useAuthActions } from './use-auth'

interface VerifyEmailFormProps {
  /** Used to log in once the email is verified. */
  credentials: Credentials
  waitSeconds: number
  onChange: () => void
}

export const VerifyEmailForm = ({
  credentials,
  waitSeconds,
  onChange,
}: VerifyEmailFormProps) => {
  const { startSession } = useAuthActions()

  return (
    <CodeForm
      sentTo={credentials.email}
      waitSeconds={waitSeconds}
      onVerify={async (otp) => {
        await verifyEmail(credentials.email, otp)
        await startSession(await login(credentials))
      }}
      onResend={() => sendEmailCode(credentials.email, 'EMAIL_VERIFICATION')}
      onChange={onChange}
    />
  )
}
