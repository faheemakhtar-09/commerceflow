import ButtonBase from '@mui/material/ButtonBase'
import { useLanguage } from '../i18n/language-context'
import { headerActionStyles } from './header-styles'

export const LanguageButton = () => {
  const { language, toggleLanguage, t } = useLanguage()

  return (
    <ButtonBase
      onClick={toggleLanguage}
      lang={language === 'en' ? 'hi' : 'en'}
      sx={headerActionStyles}
    >
      {t('switchLanguage')}
    </ButtonBase>
  )
}
