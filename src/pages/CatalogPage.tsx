import { useState } from 'react'
import type { Product, RequestStatus } from '../types'
import SearchForm from '../components/SearchForm'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'

interface CatalogPageProps {
  products: Product[]
  status: RequestStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({ products, status, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [query, setQuery] = useState('')

  const foundProducts = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <section>
      <h1 className="text-2xl font-bold">Каталог товаров</h1>
      <SearchForm onSearch={setQuery} />
      {status === 'loading' && <RequestState status="loading" />}
      {status === 'error' && <RequestState status="error" />}
      {status === 'ready' && (
        <ProductList
          products={foundProducts}
          emptyText="Ничего не найдено"
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}
