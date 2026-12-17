import { useEffect, useState } from 'react'
import type { Product, RequestStatus } from './types'
import SearchForm from './components/SearchForm'
import ProductList from './components/ProductList'
import RequestState from './components/RequestState'

interface ProductsResponse {
  products: Product[]
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<RequestStatus>('loading')
  const [query, setQuery] = useState('')

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30')
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data: ProductsResponse = await response.json()
        setProducts(data.products)
        setStatus('ready')
      } catch {
        setStatus('error')
      }
    }
    void loadProducts()
  }, [])

  const foundProducts = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <main className="mx-auto max-w-5xl p-4 sm:p-6">
      <h1 className="text-2xl font-bold">Каталог товаров</h1>
      <SearchForm onSearch={setQuery} />
      {status === 'loading' && <RequestState status="loading" />}
      {status === 'error' && <RequestState status="error" />}
      {status === 'ready' && <ProductList products={foundProducts} emptyText="Ничего не найдено" />}
    </main>
  )
}
