import { z } from 'zod'
import { BUSINESS_TYPES } from '../api/vendors'
import { emailSchema, nameSchema, phoneSchema } from '../auth/schemas'
import type { MessageKey } from '../i18n/messages'
import { STATES } from './states'

const error = (key: MessageKey) => key

const text = (min: number, max: number, message: MessageKey) =>
  z.string().trim().min(min, message).max(max, message)

const code = (pattern: RegExp, message: MessageKey) =>
  z.string().trim().toUpperCase().regex(pattern, message)

const taxFields = z.object({
  gstNumber: code(/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/, 'gstError'),
  panNumber: code(/^[A-Z]{5}\d{4}[A-Z]$/, 'panError'),
})

export const applicationSchema = z
  .object({
    shopName: nameSchema.shape.name,
    ownerName: nameSchema.shape.name,
    // A string, because nothing is chosen at first.
    businessType: z
      .string()
      .refine(
        (value) => BUSINESS_TYPES.some((type) => type === value),
        error('businessTypeError'),
      ),
    description: text(0, 500, 'descriptionError'),
    phone: phoneSchema.shape.phone,
    email: emailSchema.shape.email,
    address: text(5, 200, 'addressError'),
    city: text(2, 100, 'cityError'),
    state: z.string().refine((value) => Object.hasOwn(STATES, value), error('stateError')),
    pin: z.string().trim().regex(/^[1-9]\d{5}$/, error('pinError')),
    ...taxFields.shape,
    acceptTerms: z.boolean().refine((value) => value, error('termsError')),
  })
  // A GST number contains the PAN of its owner.
  .refine(({ gstNumber, panNumber }) => gstNumber.slice(2, 12) === panNumber, {
    path: ['panNumber'],
    error: error('panMismatch'),
    // Checked even if another field, such as the terms, is not filled in.
    when: ({ value }) => taxFields.safeParse(value).success,
  })

export type ApplicationForm = z.infer<typeof applicationSchema>

export const STEPS = [
  {
    title: 'stepShop',
    fields: ['shopName', 'ownerName', 'businessType', 'description'],
  },
  {
    title: 'stepContact',
    fields: ['phone', 'email', 'address', 'city', 'state', 'pin'],
  },
  {
    title: 'stepTax',
    fields: ['gstNumber', 'panNumber', 'acceptTerms'],
  },
] as const
