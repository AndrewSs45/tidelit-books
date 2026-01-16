import { useCallback, useState } from 'react'
import { reviewService } from '@/api/reviewService'
import type { Review, CreateReviewPayload } from '@/types/book'

interface UseReviews {
  reviews: Review[]
  isLoading: boolean
  error: string | null
  getBookReviews: (bookId: number) => Promise<void>
  createReview: (payload: CreateReviewPayload) => Promise<Review | null>
  refreshReviews: (bookId: number) => Promise<void>
}

export const useReviews = (): UseReviews => {
  const [reviews, setReviews] = useState<Review[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const getBookReviews = useCallback(async (bookId: number) => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await reviewService.getBookReviews(bookId)
      if (Array.isArray(data)) {
        setReviews(data)
      } else {
        setReviews([])
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch reviews')
      console.error('Error fetching reviews:', err)
      setReviews([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  const createReview = useCallback(async (payload: CreateReviewPayload): Promise<Review | null> => {
    setError(null)
    try {
      const newReview = await reviewService.createReview(payload)
      if (newReview) {
        // Add the new review to the list
        setReviews((prev) => Array.isArray(prev) ? [newReview, ...prev] : [newReview])
      }
      return newReview || null
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create review'
      setError(errorMessage)
      console.error('Error creating review:', err)
      return null
    }
  }, [])

  const refreshReviews = useCallback(async (bookId: number) => {
    await getBookReviews(bookId)
  }, [getBookReviews])

  return { reviews, isLoading, error, getBookReviews, createReview, refreshReviews }
}
