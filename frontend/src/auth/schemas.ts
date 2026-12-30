import { z } from 'zod'
import type { MessageKey } from '../i18n/messages'

// Error messages are keys, so forms can show them in the chosen language.
const error = (key: MessageKey) => key

// People also type spaces, or paste a number that starts with +91 or 0.
const toTenDigits = (value: string) => {
  const digits = value.replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2)
  if (digits.length === 11 && digits.startsWith('0')) return digits.slice(1)
  return digits
}

const email = z
  .string()
  .trim()
  .pipe(z.email(error('emailError')).max(255, error('emailError')))
const newPassword = z
  .string()
  .min(12, error('newPasswordError'))
  .max(72, error('newPasswordError'))
const name = z
  .string()
  .trim()
  .min(2, error('nameError'))
  .max(100, error('nameError'))

export const phoneSchema = z.object({
  phone: z
    .string()
    .transform(toTenDigits)
    .pipe(z.string().regex(/^[6-9]\d{9}$/, error('phoneError'))),
})
export const phoneRegisterSchema = phoneSchema.extend({ name })
export const codeSchema = z.object({
  otp: z.string().trim().regex(/^\d{6}$/, error('codeError')),
})
export const nameSchema = z.object({ name })
export const emailSchema = z.object({ email })
export const loginSchema = z.object({
  email,
  password: z
    .string()
    .min(1, error('passwordError'))
    .max(72, error('passwordError')),
})
export const registerSchema = z.object({ name, email, password: newPassword })
export const newPasswordSchema = z.object({ password: newPassword })
