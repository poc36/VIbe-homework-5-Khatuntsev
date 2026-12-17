export interface Product {
  id: number
  title: string
  category: string
  price: number
}

export type RequestStatus = 'loading' | 'ready' | 'error'
