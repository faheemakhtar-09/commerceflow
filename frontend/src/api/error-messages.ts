import { ApiError } from './errors'
import type { MessageKey } from '../i18n/messages'

const MESSAGE_BY_CODE: Record<string, MessageKey> = {
  INVALID_OTP: 'wrongCode',
  OTP_EXPIRED: 'codeExpired',
  OTP_ATTEMPTS_EXCEEDED: 'tooManyAttempts',
  OTP_LIMIT_REACHED: 'tooManyCodes',
  RATE_LIMIT_EXCEEDED: 'tooManyRequests',
  INVALID_CREDENTIALS: 'wrongPassword',
  EMAIL_ALREADY_REGISTERED: 'emailTaken',
  ACCOUNT_NOT_ACTIVE: 'accountNotActive',
  INVALID_RESET_TOKEN: 'resetExpired',
  FORBIDDEN: 'noAccess',
  CATEGORY_ALREADY_EXISTS: 'nameTaken',
  CATEGORY_SLUG_TAKEN: 'linkNameTaken',
  CATEGORY_SLUG_REQUIRED: 'linkNameRequired',
  BRAND_ALREADY_EXISTS: 'nameTaken',
  THEME_ALREADY_EXISTS: 'nameTaken',
  CATEGORY_IN_USE: 'hasProducts',
  BRAND_IN_USE: 'hasProducts',
  THEME_ACTIVE: 'themeIsActive',
  CATEGORY_NOT_FOUND: 'alreadyDeleted',
  BRAND_NOT_FOUND: 'alreadyDeleted',
  THEME_NOT_FOUND: 'alreadyDeleted',
  MENU_ITEM_NOT_FOUND: 'alreadyDeleted',
  PRODUCT_NOT_FOUND: 'alreadyDeleted',
  CANNOT_CHANGE_OWN_STATUS: 'ownStatus',
  NETWORK_ERROR: 'networkError',
  SERVICE_UNAVAILABLE: 'networkError',
}

export const getErrorMessage = (error: unknown): MessageKey =>
  (error instanceof ApiError && MESSAGE_BY_CODE[error.code]) || 'unknownError'
