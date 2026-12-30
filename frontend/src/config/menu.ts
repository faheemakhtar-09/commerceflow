import type { MessageKey } from '../i18n/messages'

interface MenuItem {
  label: MessageKey
  path: string
}

export const CATEGORIES: MenuItem[] = [
  { label: 'fashion', path: '/category/fashion' },
  { label: 'electronics', path: '/category/electronics' },
  { label: 'home', path: '/category/home-and-kitchen' },
  { label: 'beauty', path: '/category/beauty' },
  { label: 'grocery', path: '/category/grocery' },
  { label: 'toys', path: '/category/toys' },
]

export const SALE: MenuItem = { label: 'sale', path: '/sale' }
