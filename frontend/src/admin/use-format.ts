import { useLanguage } from '../i18n/language-context'

export const useFormat = () => {
  const locale = useLanguage().language === 'hi' ? 'hi-IN' : 'en-IN'
  const price = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'INR',
  })
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium' })

  return {
    formatPrice: (value: number) => price.format(value),
    formatDate: (value: string) => date.format(new Date(value)),
  }
}
