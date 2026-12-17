import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex flex-col rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold break-words">
        <Link to={`/products/${product.id}`} className="text-blue-700 hover:underline">
          {product.title}
        </Link>
      </h2>
      <p className="mt-1 text-sm text-slate-600">Категория: {product.category}</p>
      <p className="mt-2 font-medium">Цена: {product.price}</p>
      <button
        type="button"
        aria-pressed={isFavorite}
        onClick={() => onToggleFavorite(product.id)}
        className={isFavorite ? 'mt-4 rounded-md bg-red-100 px-3 py-2 text-red-800 focus-visible:outline-2 focus-visible:outline-offset-2' : 'mt-4 rounded-md bg-slate-900 px-3 py-2 text-white focus-visible:outline-2 focus-visible:outline-offset-2'}
      >
        {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
      </button>
    </article>
  )
}
