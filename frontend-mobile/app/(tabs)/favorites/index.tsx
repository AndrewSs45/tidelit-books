import React, { useState } from 'react'
import { FavoritesScreen } from '@/screens/FavoritesScreen'
import { BookDetailScreen } from '@/screens/BookDetailScreen'
import type { Book } from '@/types/book'

export default function FavoritesTab() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [showDetail, setShowDetail] = useState(false)

  const handleBookPress = (book: Book) => {
    setSelectedBook(book)
    setShowDetail(true)
  }

  const handleBackPress = () => {
    setShowDetail(false)
    setSelectedBook(null)
  }

  if (showDetail && selectedBook) {
    return <BookDetailScreen bookId={selectedBook.id} onBackPress={handleBackPress} />
  }

  return <FavoritesScreen onBookPress={handleBookPress} />
}

