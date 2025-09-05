export type Paged<T> = {
  items: T[]
  page: number
  pageSize: number
  totalItems: number
  totalPages: number
}

export type ApiError = {
  message: string
  status?: number
}


