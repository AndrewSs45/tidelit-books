import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import type { Book } from '@/types/book'

const FAVORITES_KEY = '@tidelit_books_favorites'

interface FavoritesContextType {
  favorites: Book[]
  isFavorite: (bookId: number) => boolean
  addFavorite: (book: Book) => Promise<void>
  removeFavorite: (bookId: number) => Promise<void>
  clearFavorites: () => Promise<void>
  isLoading: boolean
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined)

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favorites, setFavorites] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load favorites on mount
  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const data = await AsyncStorage.getItem(FAVORITES_KEY)
        if (data) {
          setFavorites(JSON.parse(data))
        }
      } catch (error) {
        console.error('Error loading favorites:', error)
      } finally {
        setIsLoading(false)
      }
    }
    loadFavorites()
  }, [])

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

  const clearFavoritesHandler = useCallback(async () => {
    await saveFavorites([])
  }, [saveFavorites])

  const value: FavoritesContextType = {
    favorites,
    isFavorite,
    addFavorite,
    removeFavorite,
    clearFavorites: clearFavoritesHandler,
    isLoading,
  }

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export const useFavoritesContext = () => {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavoritesContext must be used within FavoritesProvider')
  }
  return context
}
