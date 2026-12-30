import { api } from './client'
import { ApiError } from './errors'

export interface User {
  id: string
  /** Null until someone who signed up by phone sets it. */
  name: string | null
  email: string | null
  phone: string | null
  role: string
}

export interface Session {
  user: User
  accessToken: string
}

type EmailCodePurpose = 'EMAIL_VERIFICATION' | 'PASSWORD_RESET'

const post = async <T>(path: string, body?: object): Promise<T> =>
  (await api.post<{ data: T }>(path, body)).data.data

/** Sends a code and returns the seconds to wait before asking for another. */
const sendCode = async (path: string, body: object): Promise<number> => {
  try {
    const data = await post<{ retryAfterSeconds: number }>(path, body)
    return data.retryAfterSeconds
  } catch (error) {
    // A code was sent less than a minute ago, and it can still be used.
    if (error instanceof ApiError && error.code === 'OTP_RESEND_TOO_SOON') {
      return Number(error.data.retryAfterSeconds)
    }
    throw error
  }
}

export const sendPhoneCode = (phone: string) =>
  sendCode('/auth/phone/send-code', { phone })

export const sendEmailCode = (email: string, purpose: EmailCodePurpose) =>
  sendCode('/otp/generate', { email, purpose })

export const verifyPhone = (body: {
  phone: string
  otp: string
  whatsappUpdates: boolean
}) => post<Session>('/auth/phone/verify', body)

export const verifyEmail = (email: string, otp: string) =>
  post<void>('/otp/verify', { email, otp, purpose: 'EMAIL_VERIFICATION' })

export const verifyPasswordReset = async (email: string, otp: string) => {
  const data = await post<{ resetToken: string }>('/otp/verify', {
    email,
    otp,
    purpose: 'PASSWORD_RESET',
  })
  return data.resetToken
}

export interface Credentials {
  email: string
  password: string
}

export const login = (body: Credentials) => post<Session>('/auth/login', body)

export const register = (body: Credentials & { name: string }) =>
  post<unknown>('/auth/register', body)

export const resetPassword = (resetToken: string, newPassword: string) =>
  post<void>('/password/reset', { resetToken, newPassword })

export const logout = () => post<void>('/auth/logout')

export const getMe = async () =>
  (await api.get<{ data: { user: User } }>('/auth/me')).data.data.user

export const updateName = async (name: string) =>
  (await api.put<{ data: { user: User } }>('/users/profile', { name })).data
    .data.user
