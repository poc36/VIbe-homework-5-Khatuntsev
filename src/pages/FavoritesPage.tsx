import type { Product } from '../types'
import ProductList from '../components/ProductList'

interface FavoritesPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({ products, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id))

  return (
    <section>
      <h1 className="text-2xl font-bold">Избранное</h1>
      <ProductList
        products={favoriteProducts}
        emptyText="В избранном пока ничего нет"
        favoriteIds={favoriteIds}
        onToggleFavorite={onToggleFavorite}
      />
    </section>
  )
}
