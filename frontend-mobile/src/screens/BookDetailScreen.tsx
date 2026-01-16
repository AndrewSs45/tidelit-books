import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
  Alert,
} from 'react-native'
import { bookService } from '@/api/bookService'
import { useFavoritesContext } from '@/context/FavoritesContext'
import { useReviews } from '@/hooks/useReviews'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { RatingStars } from '@/components/RatingStars'
import { ReviewCard } from '@/components/ReviewCard'
import type { Book, CreateReviewPayload } from '@/types/book'

interface BookDetailScreenProps {
  bookId: number
  onBackPress: () => void
}

export const BookDetailScreen: React.FC<BookDetailScreenProps> = ({ bookId, onBackPress }) => {
  const [book, setBook] = useState<Book | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { isFavorite, addFavorite, removeFavorite } = useFavoritesContext()
  
  const { reviews, isLoading: isLoadingReviews, getBookReviews, createReview } = useReviews()
  const [showReviewForm, setShowReviewForm] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    rating: 5,
    comment: '',
    author: '',
  })

  useEffect(() => {
    const loadBook = async () => {
      try {
        setIsLoading(true)
        const data = await bookService.getBook(bookId)
        setBook(data)
        await getBookReviews(bookId)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load book')
      } finally {
        setIsLoading(false)
      }
    }

    loadBook()
  }, [bookId, getBookReviews])

  const handleToggleFavorite = async () => {
    if (!book) return

    if (isFavorite(book.id)) {
      await removeFavorite(book.id)
    } else {
      await addFavorite(book)
    }
  }

  const handleSubmitReview = async () => {
    if (!book || !formData.comment.trim() || !formData.author.trim()) {
      Alert.alert('Error', 'Please fill in all fields')
      return
    }

    if (formData.comment.trim().length < 10) {
      Alert.alert('Error', 'Comment must be at least 10 characters')
      return
    }

    setIsSubmitting(true)
    try {
      const payload: CreateReviewPayload = {
        book_id: book.id,
        rating: formData.rating,
        comment: formData.comment.trim(),
        author: formData.author.trim(),
      }

      const result = await createReview(payload)
      if (result) {
        Alert.alert('Success', 'Review posted successfully!')
        setFormData({ rating: 5, comment: '', author: '' })
        setShowReviewForm(false)
      }
    } catch (err) {
      Alert.alert('Error', 'Failed to post review')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleRatingChange = (rating: number) => {
    setFormData({ ...formData, rating })
  }

  if (isLoading) {
    return <LoadingSpinner message="Loading book details..." />
  }

  if (error || !book) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error || 'Book not found'}</Text>
          <TouchableOpacity style={styles.button} onPress={onBackPress}>
            <Text style={styles.buttonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBackPress}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.favoriteButton,
            { backgroundColor: isFavorite(book.id) ? '#ff6b6b' : '#ddd' },
          ]}
          onPress={handleToggleFavorite}
        >
          <Text style={styles.favoriteButtonText}>♡</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {book.coverUrl && <Image source={{ uri: book.coverUrl }} style={styles.cover} />}

        <View style={styles.info}>
          <Text style={styles.title}>{book.title}</Text>
          <Text style={styles.author}>by {book.author}</Text>
          <Text style={styles.isbn}>ISBN: {book.isbn}</Text>

          <View style={styles.ratingContainer}>
            <RatingStars rating={book.averageRating} />
            <Text style={styles.reviewCount}>({book.reviewCount} reviews)</Text>
          </View>

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{book.description}</Text>
        </View>

        {/* Reviews Section */}
        <View style={styles.reviewsSection}>
          <View style={styles.reviewsHeader}>
            <Text style={styles.sectionTitle}>Reviews ({reviews.length})</Text>
            <TouchableOpacity
              style={styles.addReviewButton}
              onPress={() => setShowReviewForm(!showReviewForm)}
            >
              <Text style={styles.addReviewButtonText}>{showReviewForm ? '✕' : '+ Add'}</Text>
            </TouchableOpacity>
          </View>

          {showReviewForm && (
            <View style={styles.reviewForm}>
              <Text style={styles.formLabel}>Your Rating</Text>
              <View style={styles.ratingSelector}>
                {[1, 2, 3, 4, 5].map((rating) => (
                  <TouchableOpacity
                    key={rating}
                    style={[
                      styles.ratingOption,
                      formData.rating === rating && styles.ratingOptionSelected,
                    ]}
                    onPress={() => handleRatingChange(rating)}
                  >
                    <Text style={styles.ratingOptionText}>★ {rating}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={styles.formLabel}>Your Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                value={formData.author}
                onChangeText={(text) => setFormData({ ...formData, author: text })}
                editable={!isSubmitting}
              />

              <Text style={styles.formLabel}>Your Comment (min 10 characters)</Text>
              <TextInput
                style={[styles.input, styles.commentInput]}
                placeholder="Write your review..."
                value={formData.comment}
                onChangeText={(text) => setFormData({ ...formData, comment: text })}
                multiline
                numberOfLines={4}
                editable={!isSubmitting}
              />

              <TouchableOpacity
                style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
                onPress={handleSubmitReview}
                disabled={isSubmitting}
              >
                <Text style={styles.submitButtonText}>
                  {isSubmitting ? 'Posting...' : 'Post Review'}
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {isLoadingReviews ? (
            <Text style={styles.loadingReviews}>Loading reviews...</Text>
          ) : reviews.length === 0 ? (
            <Text style={styles.noReviews}>No reviews yet. Be the first to review!</Text>
          ) : (
            reviews.map((review) => <ReviewCard key={review.id} review={review} />)
          )}
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    fontSize: 16,
    color: '#0066cc',
    fontWeight: '600',
  },
  favoriteButton: {
    padding: 8,
    borderRadius: 20,
  },
  favoriteButtonText: {
    fontSize: 20,
    color: 'white',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  cover: {
    width: '100%',
    height: 300,
    borderRadius: 8,
    marginBottom: 16,
    backgroundColor: '#f0f0f0',
  },
  info: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  author: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#666',
    marginBottom: 8,
  },
  isbn: {
    fontSize: 12,
    color: '#999',
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  reviewCount: {
    fontSize: 14,
    color: '#666',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  reviewsSection: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginTop: 16,
  },
  reviewsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  addReviewButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#0066cc',
    borderRadius: 4,
  },
  addReviewButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  reviewForm: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 6,
    marginBottom: 16,
  },
  formLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
    marginTop: 10,
  },
  ratingSelector: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  ratingOption: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: 4,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  ratingOptionSelected: {
    backgroundColor: '#0066cc',
    borderColor: '#0066cc',
  },
  ratingOptionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 13,
    marginBottom: 10,
  },
  commentInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#0066cc',
    paddingVertical: 10,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonDisabled: {
    backgroundColor: '#9999cc',
  },
  submitButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 14,
  },
  loadingReviews: {
    fontSize: 13,
    color: '#999',
    textAlign: 'center',
    paddingVertical: 20,
  },
  noReviews: {
    fontSize: 13,
    color: '#999',
    textAlign: 'center',
    paddingVertical: 20,
    fontStyle: 'italic',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#c33',
    marginBottom: 12,
    textAlign: 'center',
  },
  button: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#0066cc',
    borderRadius: 4,
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
  },
})
