import { z } from 'zod'
import type { MessageKey } from '../i18n/messages'

// Error messages are keys, so forms can show them in the chosen language.
const error = (key: MessageKey) => key

const name = z
  .string()
  .trim()
  .min(2, error('nameError'))
  .max(100, error('nameError'))

const color = z
  .string()
  .trim()
  .regex(/^#[0-9a-f]{6}$/i, error('colorError'))

export const catalogGroupSchema = z.object({
  name,
  description: z.string().trim().max(500, error('descriptionError')),
})

export const themeSchema = z.object({
  name,
  mode: z.enum(['light', 'dark']),
  primaryColor: color,
  secondaryColor: color,
  backgroundColor: color,
  textColor: color,
  fontFamily: z.string(),
  borderRadius: z
    .number(error('radiusError'))
    .int(error('radiusError'))
    .min(0, error('radiusError'))
    .max(50, error('radiusError')),
  logoUrl: z.union([
    z.literal(''),
    z
      .url({ protocol: /^https?$/, error: error('linkError') })
      .max(2048, error('linkError')),
  ], error('linkError')),
})

export type ThemeFormValues = z.infer<typeof themeSchema>
