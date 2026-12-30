import ErrorIcon from '@mui/icons-material/ErrorRounded'
import SuccessIcon from '@mui/icons-material/CheckCircleRounded'
import { useTheme } from '@mui/material/styles'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Toaster } from 'sonner'
import { useLanguage } from '../i18n/language-context'

/** The place where toasts appear. Show one with show-toast.ts. */
export const Toasts = () => {
  const { t } = useLanguage()
  const { palette, typography } = useTheme()
  const ref = useRef<HTMLElement>(null)

  // An open MUI dialog hides the rest of the page from screen readers. They
  // must still hear a toast, because it can say why the dialog did not save.
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new MutationObserver(() => {
      if (element.hasAttribute('aria-hidden')) {
        element.removeAttribute('aria-hidden')
      }
    })
    observer.observe(element, { attributeFilter: ['aria-hidden'] })
    return () => observer.disconnect()
  }, [])

  return createPortal(
    <Toaster
      ref={ref}
      position="top-right"
      theme={palette.mode}
      closeButton
      containerAriaLabel={t('notifications')}
      icons={{
        success: <SuccessIcon color="success" />,
        error: <ErrorIcon color="error" />,
      }}
      toastOptions={{
        closeButtonAriaLabel: t('close'),
        style: {
          gap: 12,
          padding: '14px 18px',
          border: `1px solid ${palette.divider}`,
          borderRadius: 16,
          background: palette.background.paper,
          color: palette.text.primary,
          boxShadow: '0 16px 40px rgb(0 0 0 / 0.16)',
          fontFamily: typography.fontFamily,
          fontSize: '0.9375rem',
        },
      }}
    />,
    document.body,
  )
}
