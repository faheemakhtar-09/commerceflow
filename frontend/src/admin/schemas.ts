import { z } from 'zod'
import { MENU_SECTIONS } from '../api/menus'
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

const description = z.string().trim().max(500, error('descriptionError'))

const optionalLink = z.union(
  [
    z.literal(''),
    z.url({ protocol: /^https?$/, error: error('linkError') }).max(2048),
  ],
  error('linkError'),
)

const sortOrder = z
  .number(error('sortOrderError'))
  .int(error('sortOrderError'))
  .min(0, error('sortOrderError'))
  .max(9999, error('sortOrderError'))

export const rejectSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(5, error('rejectReasonError'))
    .max(500, error('rejectReasonError')),
})

export const brandSchema = z.object({ name, description })

export const categorySchema = z.object({
  name,
  nameHi: z.string().trim().max(100, error('nameError')),
  slug: z
    .string()
    .trim()
    .max(120, error('linkNameError'))
    .regex(/^([a-z0-9]+(-[a-z0-9]+)*)?$/, error('linkNameError')),
  description,
  imageUrl: optionalLink,
  sortOrder,
  showInMenu: z.boolean(),
})

export const menuItemSchema = z.object({
  section: z.enum(MENU_SECTIONS),
  label: z
    .string()
    .trim()
    .min(1, error('linkTextError'))
    .max(60, error('linkTextError')),
  labelHi: z.string().trim().max(60, error('linkTextError')),
  // The same rule as the API: a page on this site, or a full link.
  url: z
    .string()
    .trim()
    .max(2048, error('linkUrlError'))
    .pipe(
      z.union(
        [
          z.string().regex(/^\/(?![/\\])[^\s\\]*$/),
          z.url({ protocol: /^https?$/ }),
        ],
        error('linkUrlError'),
      ),
    ),
  sortOrder,
  isActive: z.boolean(),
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
  logoUrl: optionalLink,
})

export type ThemeFormValues = z.infer<typeof themeSchema>
