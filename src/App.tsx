import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import type { Product, RequestStatus } from './types'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'

interface ProductsResponse {
  products: Product[]
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<RequestStatus>('loading')
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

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

  function toggleFavorite(id: number) {
    setFavoriteIds((current) =>
      current.includes(id) ? current.filter((favoriteId) => favoriteId !== id) : [...current, id],
    )
  }

  return (
    <main className="mx-auto max-w-5xl p-4 sm:p-6">
      <header className="mb-6">
        <Navigation favoritesCount={favoriteIds.length} />
      </header>
      <Routes>
        <Route
          path="/"
          element={
            <CatalogPage
              products={products}
              status={status}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
            />
          }
        />
        <Route
          path="/favorites"
          element={<FavoritesPage products={products} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />}
        />
        <Route
          path="/products/:id"
          element={<ProductPage products={products} status={status} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  )
}
