interface RequestStateProps {
  status: 'loading' | 'error'
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return <p role="status" className="mt-6 text-lg text-slate-700">Загрузка товаров…</p>
  }
  return <p role="alert" className="mt-6 rounded-md bg-red-50 p-4 text-lg font-medium text-red-700">Не удалось загрузить товары</p>
}
