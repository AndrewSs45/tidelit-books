import { useCallback, useState, useEffect } from 'react'
import { bookService } from '@/api/bookService'
import type { Book } from '@/types/book'

interface UseBooks {
  books: Book[]
  isLoading: boolean
  error: string | null
  refreshBooks: () => Promise<void>
  searchBooks: (query: string) => Promise<void>
  getBook: (id: number) => Promise<Book | null>
}

export const useBooks = (): UseBooks => {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refreshBooks = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await bookService.getBooks()
      if (Array.isArray(data)) {
        setBooks(data)
      } else {
        setBooks([])
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch books')
      console.error('Error fetching books:', err)
      setBooks([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  const searchBooks = useCallback(async (query: string) => {
    setIsLoading(true)
    setError(null)
    try {
      if (query.trim() === '') {
        const data = await bookService.getBooks()
        if (Array.isArray(data)) {
          setBooks(data)
        } else {
          setBooks([])
        }
      } else {
        const data = await bookService.searchBooks(query)
        if (Array.isArray(data)) {
          setBooks(data)
        } else {
          setBooks([])
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search books')
      setBooks([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  const getBook = useCallback(async (id: number): Promise<Book | null> => {
    try {
      const data = await bookService.getBook(id)
      return data || null
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch book')
      return null
    }
  }, [])

  useEffect(() => {
    refreshBooks()
  }, [refreshBooks])

  return { books, isLoading, error, refreshBooks, searchBooks, getBook }
}
