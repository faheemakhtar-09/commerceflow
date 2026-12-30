import { BrandForm } from '../../admin/BrandForm'
import { CatalogGroupManager } from '../../admin/CatalogGroupManager'
import { CategoryForm } from '../../admin/CategoryForm'
import { useLanguage } from '../../i18n/language-context'

// The keys stop an open form from staying open when the page changes.
export const CategoriesPage = () => {
  const { t } = useLanguage()

  return (
    <CatalogGroupManager
      key="categories"
      kind="categories"
      addLabel="addCategory"
      Form={CategoryForm}
      columns={[
        { label: 'sortOrder', render: ({ sortOrder }) => sortOrder },
        { label: 'itemName', render: ({ name }) => <strong>{name}</strong> },
        { label: 'nameHi', render: ({ nameHi }) => nameHi },
        { label: 'linkName', render: ({ slug }) => slug },
        {
          label: 'menu',
          render: ({ showInMenu }) => t(showInMenu ? 'shown' : 'hidden'),
        },
      ]}
    />
  )
}

export const BrandsPage = () => (
  <CatalogGroupManager
    key="brands"
    kind="brands"
    addLabel="addBrand"
    Form={BrandForm}
    columns={[
      { label: 'itemName', render: ({ name }) => <strong>{name}</strong> },
      { label: 'description', render: ({ description }) => description },
    ]}
  />
)
