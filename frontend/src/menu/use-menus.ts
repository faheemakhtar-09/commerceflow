import { useQuery } from '@tanstack/react-query'
import { getMenus, type MenuLink, type Menus } from '../api/menus'
import { useLastData } from '../components/use-last-data'
import { useLanguage } from '../i18n/language-context'

const isMenus = (saved: unknown): saved is Menus => {
  const menus = saved as Partial<Menus> | null
  return [
    menus?.header,
    menus?.footer?.help,
    menus?.footer?.company,
    menus?.footer?.legal,
  ].every(Array.isArray)
}

/** The header and footer links, in order and in the chosen language. */
export const useMenus = () => {
  const { language } = useLanguage()
  const { data } = useQuery({ queryKey: ['menus', 'visible'], queryFn: getMenus })
  const menus = useLastData('menus', data, isMenus)

  const translate = (links: MenuLink[] = []) =>
    links.map(({ id, label, labelHi, url }) => ({
      id,
      label: (language === 'hi' && labelHi) || label,
      url,
    }))

  return {
    header: translate(menus?.header),
    help: translate(menus?.footer.help),
    company: translate(menus?.footer.company),
    legal: translate(menus?.footer.legal),
  }
}
