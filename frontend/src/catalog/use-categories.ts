import { queryOptions, useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import {
  getCatalogGroups,
  type CatalogGroupKind,
  type Category,
} from '../api/catalog'
import { useLanguage } from '../i18n/language-context'

export const catalogGroupsQuery = <K extends CatalogGroupKind>(kind: K) =>
  queryOptions({
    queryKey: [kind] as const,
    queryFn: () => getCatalogGroups(kind),
  })

const STORAGE_KEY = 'categories'

const readSavedCategories = (): Category[] | undefined => {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '')
    return Array.isArray(saved) ? saved : undefined
  } catch {
    return undefined
  }
}

const savedCategories = readSavedCategories()

/**
 * The categories to show in menus, in order and in the chosen language.
 * Starts with the ones from the last visit, so the menu shows at once and also
 * when the API is down.
 */
export const useMenuCategories = () => {
  const { language } = useLanguage()
  const { data, isPending } = useQuery(catalogGroupsQuery('categories'))

  useEffect(() => {
    if (!data) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      // Storage can be full or blocked. The menu still works without it.
    }
  }, [data])

  const categories = data ?? savedCategories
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
