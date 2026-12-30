import { ApiError } from './errors'
import { messages, type Language, type MessageKey } from '../i18n/messages'

// Used for Hindi, and when there is no answer from the API.
const MESSAGE_BY_CODE: Partial<Record<string, MessageKey>> = {
  INVALID_OTP: 'wrongCode',
  OTP_EXPIRED: 'codeExpired',
  OTP_ATTEMPTS_EXCEEDED: 'tooManyAttempts',
  OTP_LIMIT_REACHED: 'tooManyCodes',
  RATE_LIMIT_EXCEEDED: 'tooManyRequests',
  INVALID_CREDENTIALS: 'wrongPassword',
  EMAIL_ALREADY_REGISTERED: 'emailTaken',
  ACCOUNT_NOT_ACTIVE: 'accountNotActive',
  INVALID_RESET_TOKEN: 'resetExpired',
  INVALID_REFRESH_TOKEN: 'sessionExpired',
  UNAUTHORIZED: 'sessionExpired',
  INTERNAL_ERROR: 'unknownError',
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
  VENDOR_NOT_FOUND: 'sellerNotFound',
  CANNOT_CHANGE_OWN_STATUS: 'ownStatus',
  NETWORK_ERROR: 'networkError',
  SERVICE_UNAVAILABLE: 'networkError',
}

/** The API's own message, or our translation of it for other languages. */
export const getErrorText = (error: unknown, language: Language): string => {
  const translated =
    error instanceof ApiError ? MESSAGE_BY_CODE[error.code] : 'unknownError'

  // The API writes its messages in English.
  const fromApi = error instanceof ApiError && error.status !== undefined
  if (fromApi && (language === 'en' || !translated)) return error.message

  return messages[language][translated ?? 'unknownError']
}
