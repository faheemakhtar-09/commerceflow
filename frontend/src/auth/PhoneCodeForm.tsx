import { sendPhoneCode, updateName, verifyPhone } from '../api/auth'
import { saveAccessToken } from '../api/session'
import { CodeForm } from './CodeForm'
import { useAuthActions } from './use-auth'

interface PhoneCodeFormProps {
  /** With the country code, such as +919876543210. */
  phone: string
  /** Saved for a new account. An account that has a name keeps it. */
  name?: string
  waitSeconds: number
  onChange: () => void
}

/** Checks the code and logs in. A new number gets an account. */
export const PhoneCodeForm = ({
  phone,
  name,
  waitSeconds,
  onChange,
}: PhoneCodeFormProps) => {
  const { startSession } = useAuthActions()

  return (
    <CodeForm
      sentTo={phone.replace(/^(\+91)(\d{5})/, '$1 $2 ')}
      waitSeconds={waitSeconds}
      onVerify={async (otp) => {
        const session = await verifyPhone({ phone, otp })
        let { user } = session
        if (name && !user.name) {
          saveAccessToken(session.accessToken)
          // The code is used up now, so a failure here must not stop the login.
          // The next step then asks for the name again.
          user = await updateName(name).catch(() => session.user)
        }
        await startSession({ ...session, user })
      }}
      onResend={() => sendPhoneCode(phone)}
      onChange={onChange}
    />
  )
}
