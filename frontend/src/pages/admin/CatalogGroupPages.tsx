import { CatalogGroupManager } from '../../admin/CatalogGroupManager'

// The keys stop an open form from staying open when the page changes.
export const CategoriesPage = () => (
  <CatalogGroupManager key="categories" kind="categories" />
)

export const BrandsPage = () => (
  <CatalogGroupManager key="brands" kind="brands" />
)
