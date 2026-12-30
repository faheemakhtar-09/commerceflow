import { api } from './client'
import type { Pagination } from './pagination'

/** Categories and brands have the same fields and the same API. */
export type CatalogGroupKind = 'categories' | 'brands'

export interface CatalogGroup {
  id: string
  name: string
  description: string | null
}

export type CatalogGroupInput = Omit<CatalogGroup, 'id'>

export const getCatalogGroups = async (kind: CatalogGroupKind) => {
  const res = await api.get<{
    data: Record<CatalogGroupKind, CatalogGroup[]>
  }>(`/${kind}`)
  return res.data.data[kind]
}

/** Creates an item, or updates the one with this id. */
export const saveCatalogGroup = async (
  kind: CatalogGroupKind,
  item: CatalogGroupInput,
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
