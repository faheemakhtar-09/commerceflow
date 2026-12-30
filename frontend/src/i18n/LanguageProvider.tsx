import { useEffect, type ReactNode } from 'react'
import { useSavedState } from '../components/use-saved-state'
import { LanguageContext } from './language-context'
import type { Language } from './messages'

const isLanguage = (value: unknown): value is Language =>
  value === 'en' || value === 'hi'

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useSavedState<Language>(
    'language',
    'en',
    isLanguage,
  )

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  return (
    <LanguageContext
      value={{
        language,
        toggleLanguage: () => setLanguage(language === 'en' ? 'hi' : 'en'),
      }}
    >
      {children}
    </LanguageContext>
  )
}
