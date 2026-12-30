import type { MenuItem } from '../api/menus'
import type { MessageKey } from '../i18n/messages'

export const SECTION_LABELS: Record<MenuItem['section'], MessageKey> = {
  HEADER: 'topMenu',
  HELP: 'footerHelp',
  COMPANY: 'footerCompany',
  LEGAL: 'footerLegal',
}
