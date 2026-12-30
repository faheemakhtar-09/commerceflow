import { api } from './client'
import type { Pagination } from './pagination'

export interface Brand {
  id: string
  name: string
  description: string | null
}

export interface Category extends Brand {
  /** The Hindi name. */
  nameHi: string | null
  /** Used in page addresses, such as /category/shoes. */
  slug: string
  imageUrl: string | null
  sortOrder: number
  showInMenu: boolean
}

/** Categories and brands work the same way, but have different fields. */
export interface CatalogGroups {
  categories: Category
  brands: Brand
}
export type CatalogGroupKind = keyof CatalogGroups

export interface CatalogGroupInputs {
  /** Without a slug, the API makes one or keeps the current one. */
  categories: Omit<Category, 'id' | 'slug'> & { slug?: string }
  brands: Omit<Brand, 'id'>
}

export const getCatalogGroups = async <K extends CatalogGroupKind>(kind: K) => {
  const res = await api.get<{ data: Record<K, CatalogGroups[K][]> }>(`/${kind}`)
  return res.data.data[kind]
}

/** Creates an item, or updates the one with this id. */
export const saveCatalogGroup = async <K extends CatalogGroupKind>(
  kind: K,
  item: CatalogGroupInputs[K],
  id?: string,
) => {
  await (id ? api.put(`/${kind}/${id}`, item) : api.post(`/${kind}`, item))
}

export const deleteCatalogGroup = async (kind: CatalogGroupKind, id: string) => {
  await api.delete(`/${kind}/${id}`)
}

export const PRODUCT_STATUSES = ['DRAFT', 'ACTIVE', 'INACTIVE'] as const
export type ProductStatus = (typeof PRODUCT_STATUSES)[number]

export interface Product {
  id: string
  name: string
  price: number
  status: ProductStatus
  category: { id: string; name: string }
  brand: { id: string; name: string } | null
  images: { url: string; altText: string | null }[]
  createdAt: string
}

export interface ProductFilters {
  page: number
  search?: string
  categoryId?: string
  status: ProductStatus | 'ALL'
}

export const getProducts = async (filters: ProductFilters) => {
  const res = await api.get<{
    data: { products: Product[]; pagination: Pagination }
  }>('/products', { params: filters })
  return res.data.data
}

export const setProductStatus = async (id: string, status: ProductStatus) => {
  await api.patch(`/products/${id}/status`, { status })
}

export const deleteProduct = async (id: string) => {
  await api.delete(`/products/${id}`)
}
