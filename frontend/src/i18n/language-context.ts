import { createContext, useContext } from 'react'
import { messages, type Language, type MessageKey } from './messages'

interface LanguageContextValue {
  language: Language
  toggleLanguage: () => void
}

export const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  toggleLanguage: () => {},
})

export const useLanguage = () => {
  const { language, toggleLanguage } = useContext(LanguageContext)
  return {
    language,
    toggleLanguage,
    t: (key: MessageKey) => messages[language][key],
  }
}
