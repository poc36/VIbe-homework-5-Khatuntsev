import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold break-words">{product.title}</h2>
      <p className="mt-1 text-sm text-slate-600">Категория: {product.category}</p>
      <p className="mt-2 font-medium">Цена: {product.price}</p>
    </article>
  )
}
