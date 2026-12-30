import { getErrorText } from '../api/error-messages'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'

// Components, so an open toast follows a change of language.

export const ErrorText = ({ error }: { error: unknown }) =>
  getErrorText(error, useLanguage().language)

export const MessageText = ({ message }: { message: MessageKey }) =>
  useLanguage().t(message)
