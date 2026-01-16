import React from 'react'
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native'
import type { Book } from '@/types/book'

interface BookCardProps {
  book: Book
  onPress: (book: Book) => void
}

export const BookCard: React.FC<BookCardProps> = ({ book, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(book)}>
      {book.coverUrl && <Image source={{ uri: book.coverUrl }} style={styles.cover} />}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.author}>by {book.author}</Text>
        <Text style={styles.isbn}>ISBN: {book.isbn}</Text>
        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>★ {book.averageRating.toFixed(1)}</Text>
          <Text style={styles.reviewCount}>({book.reviewCount})</Text>
        </View>
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  cover: {
    width: '100%',
    height: 200,
    backgroundColor: '#f0f0f0',
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  author: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#666',
    marginBottom: 4,
  },
  isbn: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rating: {
    fontSize: 14,
    color: '#ffc107',
    fontWeight: '600',
  },
  reviewCount: {
    fontSize: 12,
    color: '#666',
  },
})
