import { api } from './client'

export interface SiteTheme {
  mode: 'light' | 'dark'
  primaryColor: string
  secondaryColor: string
  backgroundColor: string
  textColor: string
  fontFamily: string
  borderRadius: number
  logoUrl: string | null
}

export interface Theme extends SiteTheme {
  id: string
  name: string
  isActive: boolean
}

export type ThemeInput = Omit<Theme, 'id' | 'isActive'>

export const getActiveTheme = async (): Promise<SiteTheme> => {
  const res = await api.get<{ data: { theme: SiteTheme } }>('/themes/active')
  return res.data.data.theme
}

// The calls below are for admins only.

export const getThemes = async () =>
  (await api.get<{ data: { themes: Theme[] } }>('/themes')).data.data.themes

/** Creates a theme, or updates the one with this id. */
export const saveTheme = async (theme: ThemeInput, id?: string) => {
  await (id ? api.patch(`/themes/${id}`, theme) : api.post('/themes', theme))
}

export const activateTheme = async (id: string) => {
  await api.post(`/themes/${id}/activate`)
}

export const deleteTheme = async (id: string) => {
  await api.delete(`/themes/${id}`)
}
