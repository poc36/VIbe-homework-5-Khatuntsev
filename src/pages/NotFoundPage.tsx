import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold">Маршрут не найден</h1>
      <p className="mt-2 text-slate-700">Такой страницы в каталоге нет.</p>
      <Link to="/" className="mt-4 inline-block text-blue-700 hover:underline">Перейти в каталог</Link>
    </section>
  )
}
