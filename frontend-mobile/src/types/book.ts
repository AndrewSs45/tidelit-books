export interface Book {
  id: number
  isbn: string
  title: string
  author: string
  description: string
  coverUrl: string | null
  averageRating: number
  reviewCount: number
  viewCount: number
  createdAt: string
  updatedAt: string
}

export interface Review {
  id: number
  bookId: number
  rating: number
  comment: string
  author: string
  createdAt: string
  updatedAt: string
}

export interface CreateReviewPayload {
  book_id: number
  rating: number
  comment: string
  author: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  count?: number
  message?: string
  errors?: Record<string, string>
}
