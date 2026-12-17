import { Link } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <nav className="flex flex-wrap gap-4 text-blue-700">
      <Link to="/" className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">Каталог</Link>
      <Link to="/favorites" className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">Избранное ({favoritesCount})</Link>
    </nav>
  )
}
