import { api } from './client'

export interface MenuLink {
  id: string
  label: string
  /** The Hindi text. */
  labelHi: string | null
  /** A page on this site, such as /sale, or a full link to another site. */
  url: string
}

export interface Menus {
  header: MenuLink[]
  footer: Record<'help' | 'company' | 'legal', MenuLink[]>
}

export const MENU_SECTIONS = ['HEADER', 'HELP', 'COMPANY', 'LEGAL'] as const

export interface MenuItem extends MenuLink {
  section: (typeof MENU_SECTIONS)[number]
  sortOrder: number
  isActive: boolean
}

export const getMenus = async () =>
  (await api.get<{ data: { menus: Menus } }>('/menus')).data.data.menus

// The calls below are for admins only.

export const getMenuItems = async () => {
  const res = await api.get<{ data: { menuItems: MenuItem[] } }>('/menu-items')
  return res.data.data.menuItems
}

/** Creates a link, or updates the one with this id. */
export const saveMenuItem = async (item: Omit<MenuItem, 'id'>, id?: string) => {
  await (id ? api.patch(`/menu-items/${id}`, item) : api.post('/menu-items', item))
}

export const deleteMenuItem = async (id: string) => {
  await api.delete(`/menu-items/${id}`)
}
