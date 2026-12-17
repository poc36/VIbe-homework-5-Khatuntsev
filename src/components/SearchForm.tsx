import { useState, type SubmitEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()
    if (query === '') {
      setError('Введите название товара')
      return
    }
    if (query.length < 2) {
      setError('Введите минимум 2 символа')
      return
    }
    setError('')
    onSearch(query)
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-start">
      <div className="flex-1">
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          aria-label="Название товара"
          placeholder="Название товара"
          className="w-full rounded-md border border-slate-300 px-3 py-2"
        />
        {error !== '' && <p className="mt-1 text-sm text-red-700">{error}</p>}
      </div>
      <button type="submit" className="rounded-md bg-slate-900 px-4 py-2 text-white focus-visible:outline-2 focus-visible:outline-offset-2">
        Найти
      </button>
    </form>
  )
}
