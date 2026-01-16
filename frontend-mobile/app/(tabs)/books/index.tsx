import React from 'react'
import { useRouter } from 'expo-router'
import { BooksListScreen } from '@/screens/BooksListScreen'
import type { Book } from '@/types/book'

export default function BooksTab() {
  const router = useRouter()

  const handleBookPress = (book: Book) => {
    if (!book?.id) {
      console.error('Book ID is missing')
      return
    }
    router.push(`/(tabs)/books/${book.id}`)
  }

  return <BooksListScreen onBookPress={handleBookPress} />
}

