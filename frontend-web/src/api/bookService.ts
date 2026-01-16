import client from './client'
import type { Book, ApiResponse } from '@/types/book'

export const bookService = {
  async getBooks(): Promise<Book[]> {
    try {
      const response = await client.get<ApiResponse<Book[]>>('/api/books')
      return response.data.data || []
    } catch (error) {
      console.error('Error fetching books:', error)
      throw error
    }
  },

  async getBook(id: number): Promise<Book | null> {
    try {
      const response = await client.get<ApiResponse<Book>>(`/api/books/${id}`)
      return response.data.data || null
    } catch (error) {
      console.error(`Error fetching book ${id}:`, error)
      throw error
    }
  },

  async searchBooks(query: string): Promise<Book[]> {
    try {
      const response = await client.get<ApiResponse<Book[]>>('/api/books', {
        params: { search: query },
      })
      return response.data.data || []
    } catch (error) {
      console.error('Error searching books:', error)
      throw error
    }
  },

  async incrementViewCount(id: number): Promise<Book | null> {
    try {
      const response = await client.get<ApiResponse<Book>>(`/api/books/${id}`)
      return response.data.data || null
    } catch (error) {
      console.error(`Error incrementing view count for book ${id}:`, error)
      throw error
    }
  },
}
