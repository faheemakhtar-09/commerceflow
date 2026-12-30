import { queryOptions, useQuery } from '@tanstack/react-query'
import {
  getCatalogGroups,
  type CatalogGroupKind,
  type Category,
} from '../api/catalog'
import { useLastData } from '../components/use-last-data'
import { useLanguage } from '../i18n/language-context'

export const catalogGroupsQuery = <K extends CatalogGroupKind>(kind: K) =>
  queryOptions({
    queryKey: [kind] as const,
    queryFn: () => getCatalogGroups(kind),
  })

const isCategoryList = (saved: unknown): saved is Category[] =>
  Array.isArray(saved)

/** The categories to show in menus, in order and in the chosen language. */
export const useMenuCategories = () => {
  const { language } = useLanguage()
  const { data, isPending } = useQuery(catalogGroupsQuery('categories'))
  const categories = useLastData('categories', data, isCategoryList)

  return {
    isPending: isPending && !categories,
    categories: (categories ?? [])
      .filter(({ showInMenu }) => showInMenu)
      .map(({ id, name, nameHi, slug, imageUrl }) => ({
        id,
        label: (language === 'hi' && nameHi) || name,
        path: `/category/${slug}`,
        imageUrl,
      })),
  }
}
