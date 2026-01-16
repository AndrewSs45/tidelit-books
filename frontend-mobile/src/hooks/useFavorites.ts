import { useCallback, useState, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import type { Book } from '@/types/book'

const FAVORITES_KEY = '@tidelit_books_favorites'

interface UseFavorites {
  favorites: Book[]
  isFavorite: (bookId: number) => boolean
  addFavorite: (book: Book) => Promise<void>
  removeFavorite: (bookId: number) => Promise<void>
  clearFavorites: () => Promise<void>
}

export const useFavorites = (): UseFavorites => {
  const [favorites, setFavorites] = useState<Book[]>([])

  useEffect(() => {
    loadFavorites()
  }, [])

  const loadFavorites = async () => {
    try {
      const data = await AsyncStorage.getItem(FAVORITES_KEY)
      if (data) {
        setFavorites(JSON.parse(data))
      }
    } catch (error) {
      console.error('Error loading favorites:', error)
    }
  }

  const saveFavorites = useCallback(async (books: Book[]) => {
    try {
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(books))
      setFavorites(books)
    } catch (error) {
      console.error('Error saving favorites:', error)
    }
  }, [])

  const isFavorite = useCallback((bookId: number) => {
    return favorites.some((book) => book.id === bookId)
  }, [favorites])

  const addFavorite = useCallback(
    async (book: Book) => {
      if (!isFavorite(book.id)) {
        const updated = [...favorites, book]
        await saveFavorites(updated)
      }
    },
    [favorites, isFavorite, saveFavorites]
  )

  const removeFavorite = useCallback(
    async (bookId: number) => {
      const updated = favorites.filter((book) => book.id !== bookId)
      await saveFavorites(updated)
    },
    [favorites, saveFavorites]
  )

  const clearFavorites = useCallback(async () => {
    await saveFavorites([])
  }, [saveFavorites])

  return { favorites, isFavorite, addFavorite, removeFavorite, clearFavorites }
}
