import Link from '@mui/material/Link'
import { Link as RouterLink } from 'react-router'
import { useLanguage } from '../i18n/language-context'
import type { MessageKey } from '../i18n/messages'
import { useReturnPath } from './use-return-path'

/** Links between login pages. Keeps the page to return to after login. */
export const AuthLink = ({ to, label }: { to: string; label: MessageKey }) => {
  const { t } = useLanguage()
  const from = useReturnPath()

  return (
    <Link
      component={RouterLink}
      to={to}
      state={{ from }}
      sx={{ fontWeight: 600 }}
    >
      {t(label)}
    </Link>
  )
}
