import client from './client'
import type { Review, CreateReviewPayload, ApiResponse } from '@/types/book'

export const reviewService = {
  async createReview(payload: CreateReviewPayload): Promise<Review> {
    try {
      const response = await client.post<ApiResponse<Review>>('/api/reviews', payload)
      if (!response.data.data) {
        throw new Error('No data returned')
      }
      return response.data.data
    } catch (error) {
      console.error('Error creating review:', error)
      throw error
    }
  },

  async getBookReviews(bookId: number): Promise<Review[]> {
    try {
      const response = await client.get<ApiResponse<Review[]>>(`/api/reviews/book/${bookId}`)
      return response.data.data || []
    } catch (error) {
      console.error(`Error fetching reviews for book ${bookId}:`, error)
      throw error
    }
  },

  async getReview(id: number): Promise<Review> {
    try {
      const response = await client.get<ApiResponse<Review>>(`/api/reviews/${id}`)
      if (!response.data.data) {
        throw new Error('Review not found')
      }
      return response.data.data
    } catch (error) {
      console.error(`Error fetching review ${id}:`, error)
      throw error
    }
  },

  async getAllReviews(): Promise<Review[]> {
    try {
      const response = await client.get<ApiResponse<Review[]>>('/api/reviews')
      return response.data.data || []
    } catch (error) {
      console.error('Error fetching all reviews:', error)
      throw error
    }
  },
}
