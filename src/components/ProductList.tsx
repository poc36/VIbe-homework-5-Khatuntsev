import type { Product } from '../types'
import ProductCard from './ProductCard'

interface ProductListProps {
  products: Product[]
  emptyText: string
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function ProductList({ products, emptyText, favoriteIds, onToggleFavorite }: ProductListProps) {
  if (products.length === 0) {
    return <p className="mt-6 text-lg text-slate-700">{emptyText}</p>
  }
  return (
    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
