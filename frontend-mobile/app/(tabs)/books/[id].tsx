import React, { useEffect, useState } from 'react'
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, TouchableOpacity, Image } from 'react-native'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { bookService } from '@/api/bookService'
import { RatingStars } from '@/components/RatingStars'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import type { Book } from '@/types/book'

export default function BookDetail() {
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const [book, setBook] = useState<Book | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadBook = async () => {
      try {
        setError(null)
        
        // Validate ID parameter exists
        if (!id) {
          setError('📱 Book ID is required')
          setIsLoading(false)
          return
        }

        // Parse and validate ID
        const bookId = parseInt(id, 10)
        if (isNaN(bookId) || bookId <= 0) {
          setError('❌ Invalid book ID format')
          setIsLoading(false)
          return
        }

        // Fetch book data
        const bookData = await bookService.getBook(bookId)
        
        if (!bookData || !bookData.id) {
          setError('📖 Book not found')
          setBook(null)
        } else {
          setBook(bookData)
          // Increment view count (non-critical, don't block on errors)
          try {
            await bookService.incrementViewCount(bookId)
          } catch (viewErr) {
            console.warn('Failed to increment view count:', viewErr)
          }
        }
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : 'Failed to load book'
        setError(`⚠️ ${errorMsg}`)
        console.error('Error loading book:', err)
      } finally {
        setIsLoading(false)
      }
    }

    loadBook()
  }, [id])

  const handleGoBack = () => {
    router.back()
  }

  if (isLoading) {
    return (
      <View style={styles.container}>
        <LoadingSpinner />
      </View>
    )
  }

  if (error || !book) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error || '📖 Book not found'}</Text>
          <Text style={styles.errorDescription}>
            {error?.includes('not found')
              ? 'This book might have been removed or is no longer available.'
              : 'Please try again or go back to the books list.'}
          </Text>
          <TouchableOpacity style={styles.button} onPress={handleGoBack}>
            <Text style={styles.buttonText}>← Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Book Cover */}
      {book.coverUrl ? (
        <Image
          source={{ uri: book.coverUrl }}
          style={styles.bookCover}
          onError={() => console.warn('Failed to load book cover')}
        />
      ) : (
        <View style={styles.bookCoverPlaceholder}>
          <Text style={styles.placeholderText}>📚</Text>
        </View>
      )}

      {/* Book Info */}
      <View style={styles.content}>
        <Text style={styles.title}>{book.title}</Text>
        
        <Text style={styles.author}>by {book.author}</Text>

        {book.isbn && (
          <Text style={styles.isbn}>ISBN: {book.isbn}</Text>
        )}

        {/* Rating and Stats */}
        <View style={styles.statsContainer}>
          {book.averageRating > 0 ? (
            <View style={styles.ratingContainer}>
              <RatingStars rating={book.averageRating} />
              <Text style={styles.ratingText}>
                {book.averageRating.toFixed(1)} ({book.reviewCount} {book.reviewCount === 1 ? 'review' : 'reviews'})
              </Text>
            </View>
          ) : (
            <Text style={styles.notRatedText}>Not rated yet</Text>
          )}

          {book.viewCount !== undefined && (
            <Text style={styles.viewCount}>
              👁️ {book.viewCount} {book.viewCount === 1 ? 'view' : 'views'}
            </Text>
          )}
        </View>

        {/* Description */}
        {book.description && (
          <View style={styles.descriptionContainer}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{book.description}</Text>
          </View>
        )}

        {/* Go Back Button */}
        <TouchableOpacity style={styles.button} onPress={handleGoBack}>
          <Text style={styles.buttonText}>← Go Back</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  bookCover: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  bookCoverPlaceholder: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  placeholderText: {
    fontSize: 60,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 8,
    color: '#1f2937',
  },
  author: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#6b7280',
    marginBottom: 8,
  },
  isbn: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 16,
  },
  statsContainer: {
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#374151',
  },
  notRatedText: {
    fontSize: 14,
    color: '#9ca3af',
  },
  viewCount: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 8,
  },
  descriptionContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#1f2937',
  },
  description: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#dc2626',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorDescription: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 24,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: '#0066cc',
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
})

