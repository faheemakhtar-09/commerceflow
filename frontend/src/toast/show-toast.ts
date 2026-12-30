import { createElement } from 'react'
import { toast } from 'sonner'
import { ApiError } from '../api/errors'
import type { MessageKey } from '../i18n/messages'
import { ErrorText, MessageText } from './ToastText'

export const showError = (error: unknown) => {
  toast.error(createElement(ErrorText, { error }), {
    // The same error again replaces its toast instead of adding another.
    id: error instanceof ApiError ? error.code : 'error',
    duration: 7000,
  })
}

export const showSuccess = (message: MessageKey) => {
  toast.success(createElement(MessageText, { message }))
}

export const closeToasts = () => {
  toast.dismiss()
}
