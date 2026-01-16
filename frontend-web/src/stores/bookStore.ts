import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { bookService } from '@/api/bookService'
import type { Book } from '@/types/book'

export const useBookStore = defineStore('book', () => {
  const books = ref<Book[]>([])
  const selectedBook = ref<Book | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const bookCount = computed(() => books.value.length)

  const fetchBooks = async () => {
    isLoading.value = true
    error.value = null
    try {
      books.value = await bookService.getBooks()
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch books'
      console.error('Error fetching books:', err)
    } finally {
      isLoading.value = false
    }
  }

  const fetchBook = async (id: number) => {
    isLoading.value = true
    error.value = null
    try {
      selectedBook.value = await bookService.getBook(id)
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch book'
      console.error('Error fetching book:', err)
    } finally {
      isLoading.value = false
    }
  }

  const searchBooks = async (query: string) => {
    isLoading.value = true
    error.value = null
    try {
      if (query.trim() === '') {
        books.value = await bookService.getBooks()
      } else {
        books.value = await bookService.searchBooks(query)
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to search books'
      console.error('Error searching books:', err)
    } finally {
      isLoading.value = false
    }
  }

  const clearError = () => {
    error.value = null
  }

  const clearSelectedBook = () => {
    selectedBook.value = null
  }

  return {
    books,
    selectedBook,
    isLoading,
    error,
    bookCount,
    fetchBooks,
    fetchBook,
    searchBooks,
    clearError,
    clearSelectedBook,
  }
})
