import { Link, useParams } from 'react-router-dom'
import type { Product, RequestStatus } from '../types'
import RequestState from '../components/RequestState'

interface ProductPageProps {
  products: Product[]
  status: RequestStatus
}

export default function ProductPage({ products, status }: ProductPageProps) {
  const { id } = useParams()

  if (status === 'loading') {
    return <RequestState status="loading" />
  }
  if (status === 'error') {
    return <RequestState status="error" />
  }

  const product = products.find((item) => String(item.id) === id)

  if (product === undefined) {
    return (
      <section>
        <h1 className="text-2xl font-bold">Товар не найден</h1>
        <Link to="/" className="mt-4 inline-block text-blue-700 hover:underline">Вернуться в каталог</Link>
      </section>
    )
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold break-words">{product.title}</h1>
      <p className="mt-2 text-slate-600">Категория: {product.category}</p>
      <p className="mt-2 text-lg font-medium">Цена: {product.price}</p>
      <Link to="/" className="mt-4 inline-block text-blue-700 hover:underline">Вернуться в каталог</Link>
    </section>
  )
}
