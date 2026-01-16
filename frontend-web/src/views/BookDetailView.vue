<template>
  <div class="book-detail-view">
    <button @click="goBack" class="btn-back">← Back to Books</button>

    <!-- Loading state -->
    <LoadingSpinner v-if="bookStore.isLoading || isLoadingViews" message="Loading book details..." />

    <!-- Error state -->
    <div v-else-if="bookStore.error || localError" class="error-message">
      <p>⚠️ {{ bookStore.error || localError }}</p>
      <button @click="goBack" class="btn-error">Go Back to Books</button>
    </div>

    <!-- Book loaded successfully -->
    <div v-else-if="bookStore.selectedBook && isValidBook" class="book-detail">
      <!-- Book Header -->
      <div class="book-header">
        <!-- Book Cover -->
        <div v-if="bookStore.selectedBook.coverUrl" class="book-cover">
          <img 
            :src="bookStore.selectedBook.coverUrl" 
            :alt="bookStore.selectedBook.title || 'Book Cover'"
            @error="handleImageError"
          />
        </div>
        <div v-else class="book-cover-placeholder">
          <span>No Image</span>
        </div>

        <!-- Book Info -->
        <div class="book-info">
          <h1 v-if="bookStore.selectedBook.title" class="book-title">
            {{ bookStore.selectedBook.title }}
          </h1>
          <p v-if="bookStore.selectedBook.author" class="book-author">
            by {{ bookStore.selectedBook.author }}
          </p>
          <p v-if="bookStore.selectedBook.isbn" class="book-isbn">
            ISBN: {{ bookStore.selectedBook.isbn }}
          </p>

          <!-- Rating Section -->
          <div class="book-rating">
            <RatingStars 
              :rating="calculatedAverageRating > 0 ? calculatedAverageRating : 0" 
              :readonly="true" 
            />
            <span v-if="validReviewCount > 0" class="rating-info">
              {{ calculatedAverageRating.toFixed(1) }} · {{ validReviewCount }} review<span v-if="validReviewCount !== 1">s</span>
            </span>
            <span v-else class="not-rated">Not rated</span>
          </div>

          <!-- View Count -->
          <div v-if="bookStore.selectedBook.viewCount !== undefined" class="view-count">
            👁️ {{ bookStore.selectedBook.viewCount }} view<span v-if="bookStore.selectedBook.viewCount !== 1">s</span>
          </div>
        </div>
      </div>

      <!-- Description -->
      <div v-if="bookStore.selectedBook.description" class="book-description">
        <h2>Description</h2>
        <p>{{ bookStore.selectedBook.description }}</p>
      </div>

      <!-- Review Form -->
      <div class="reviews-section">
        <h2>Write a Review</h2>
        <ReviewForm 
          v-if="bookStore.selectedBook.id"
          :book-id="bookStore.selectedBook.id" 
          @review-created="loadReviews"
        />
      </div>

      <!-- Reviews Loading -->
      <div v-if="isLoadingReviews" class="reviews-loading">
        <LoadingSpinner message="Loading reviews..." />
      </div>

      <!-- Reviews List -->
      <div v-else-if="currentBookReviews.length > 0" class="reviews-list">
        <h2>Reviews ({{ validReviewCount }})</h2>
        <ReviewCard 
          v-for="review in currentBookReviews" 
          :key="review.id"
          :review="review"
        />
      </div>

      <!-- No Reviews Message -->
      <div v-else class="no-reviews">
        <p>📝 No reviews yet. Be the first to review this book!</p>
      </div>
    </div>

    <!-- Book Not Found -->
    <div v-else class="empty-state">
      <p>📖 Book not found</p>
      <p class="empty-text">The book you're looking for doesn't exist or has been removed.</p>
      <button @click="goBack" class="btn-primary">Go Back to Books</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useBookStore } from '@/stores/bookStore'
import { reviewService } from '@/api/reviewService'
import { bookService } from '@/api/bookService'
import type { Review } from '@/types/book'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import RatingStars from '@/components/RatingStars.vue'
import ReviewForm from '@/components/ReviewForm.vue'
import ReviewCard from '@/components/ReviewCard.vue'

const router = useRouter()
const route = useRoute()
const bookStore = useBookStore()
const currentBookReviews = ref<Review[]>([])
const localError = ref<string | null>(null)
const isLoadingReviews = ref(false)
const isLoadingViews = ref(false)

// Validate book has required fields
const isValidBook = computed(() => {
  if (!bookStore.selectedBook) return false
  return !!(bookStore.selectedBook.id && bookStore.selectedBook.title)
})

// Computed property para calcular el promedio de ratings
const calculatedAverageRating = computed(() => {
  if (!Array.isArray(currentBookReviews.value) || currentBookReviews.value.length === 0) {
    return 0
  }
  
  const validReviews = currentBookReviews.value.filter(
    r => r && r.rating && typeof r.rating === 'number' && r.rating > 0
  )
  
  if (validReviews.length === 0) {
    return 0
  }
  
  const sum = validReviews.reduce((acc, review) => acc + (review.rating || 0), 0)
  return Math.round((sum / validReviews.length) * 10) / 10
})

// Computed property para contar reseñas válidas
const validReviewCount = computed(() => {
  if (!Array.isArray(currentBookReviews.value)) return 0
  return currentBookReviews.value.filter(
    r => r && r.rating && typeof r.rating === 'number' && r.rating > 0
  ).length
})

const goBack = () => {
  localError.value = null
  router.push('/')
}

const handleImageError = () => {
  console.warn('Failed to load book cover image')
}

const loadBookReviews = async () => {
  if (!bookStore.selectedBook?.id) return
  
  isLoadingReviews.value = true
  try {
    const allReviews = await reviewService.getAllReviews()
    
    if (Array.isArray(allReviews)) {
      currentBookReviews.value = allReviews.filter(r => r && r.bookId === bookStore.selectedBook?.id) || []
    } else {
      currentBookReviews.value = []
    }
  } catch (err) {
    console.error('Error loading book reviews:', err)
    currentBookReviews.value = []
    localError.value = 'Could not load reviews. Please try again.'
  } finally {
    isLoadingReviews.value = false
  }
}

const loadReviews = async () => {
  try {
    if (bookStore.selectedBook?.id) {
      await bookStore.fetchBook(bookStore.selectedBook.id)
    }
    await loadBookReviews()
    reviewsListComponent.value?.loadReviews?.()
  } catch (err) {
    console.error('Error reloading reviews:', err)
    localError.value = 'Failed to reload reviews. Please try again.'
  }
}

const incrementViewCount = async (bookId: number) => {
  isLoadingViews.value = true
  try {
    await bookService.incrementViewCount(bookId)
  } catch (err) {
    console.error('Error incrementing view count:', err)
  } finally {
    isLoadingViews.value = false
  }
}

// Watch for route changes to validate ID
watch(
  () => route.params.id,
  (newId) => {
    if (!newId) {
      localError.value = 'Book ID is missing'
    }
  }
)

onMounted(async () => {
  try {
    localError.value = null
    
    const bookIdParam = route.params.id
    if (!bookIdParam) {
      localError.value = 'Book ID is missing'
      return
    }

    const bookId = parseInt(bookIdParam as string, 10)
    
    if (isNaN(bookId) || bookId <= 0) {
      localError.value = 'Invalid book ID format'
      return
    }

    bookStore.clearError()
    await bookStore.fetchBook(bookId)
    
    if (!bookStore.selectedBook) {
      bookStore.error = 'Book not found'
      return
    }

    if (!isValidBook.value) {
      bookStore.error = 'Book data is incomplete'
      return
    }

    await Promise.all([
      incrementViewCount(bookId),
      loadBookReviews()
    ])
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : 'Failed to load book'
    bookStore.error = errorMsg
    console.error('Error in BookDetailView mount:', err)
  }
})
</script>

<style scoped>
.book-detail-view {
  padding: 20px;
  max-width: 900px;
  margin: 0 auto;
}

.btn-back {
  padding: 8px 16px;
  background-color: #666;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  margin-bottom: 20px;
  transition: background-color 0.2s;
}

.btn-back:hover {
  background-color: #555;
}

.btn-error {
  padding: 8px 16px;
  background-color: #c33;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  margin-top: 10px;
}

.btn-error:hover {
  background-color: #a22;
}

.btn-primary {
  padding: 10px 20px;
  background-color: #0066cc;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
}

.btn-primary:hover {
  background-color: #0052a3;
}

.book-detail {
  animation: fadeIn 0.3s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.book-header {
  display: flex;
  gap: 30px;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e0e0e0;
}

.book-cover {
  flex-shrink: 0;
  width: 250px;
  height: 350px;
  border-radius: 8px;
  overflow: hidden;
  background-color: #f0f0f0;
}

.book-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.book-cover-placeholder {
  flex-shrink: 0;
  width: 250px;
  height: 350px;
  border-radius: 8px;
  background-color: #f0f0f0;
  border: 2px dashed #ddd;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  font-weight: 600;
}

.book-info {
  flex: 1;
}

.book-title {
  margin: 0 0 12px 0;
  font-size: 32px;
  color: #333;
  font-weight: 600;
}

.book-author {
  font-size: 18px;
  font-style: italic;
  color: #666;
  margin: 8px 0;
}

.book-isbn {
  color: #999;
  margin: 8px 0;
  font-size: 14px;
}

.book-rating {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  font-size: 14px;
}

.rating-info {
  color: #666;
  font-weight: 500;
}

.not-rated {
  color: #999;
  font-style: italic;
}

.view-count {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 12px;
  font-size: 14px;
  color: #666;
  font-weight: 500;
}

.book-description {
  margin-bottom: 30px;
}

.book-description h2 {
  font-size: 20px;
  margin-bottom: 12px;
  color: #333;
}

.book-description p {
  line-height: 1.6;
  color: #555;
  font-size: 16px;
}

.reviews-section h2 {
  font-size: 20px;
  margin-bottom: 16px;
  color: #333;
}

.no-reviews {
  padding: 24px;
  text-align: center;
  background-color: #f9f9f9;
  border-radius: 4px;
  color: #999;
  margin-top: 20px;
}

.error-message {
  padding: 20px;
  background-color: #fee;
  border: 1px solid #fcc;
  border-radius: 4px;
  color: #c33;
  animation: fadeIn 0.3s ease-in;
}

.error-message p {
  margin: 0 0 10px 0;
  font-size: 16px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
}

.empty-state p {
  font-size: 18px;
  margin: 12px 0;
}

.empty-text {
  font-size: 14px;
  color: #bbb;
}

.reviews-list {
  margin-top: 40px;
}

.reviews-list h2 {
  margin-bottom: 20px;
  font-size: 22px;
  color: #1f2937;
  border-bottom: 2px solid #e5e7eb;
  padding-bottom: 10px;
}

.reviews-loading {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 200px;
}

@media (max-width: 768px) {
  .book-header {
    flex-direction: column;
    gap: 20px;
  }

  .book-cover,
  .book-cover-placeholder {
    width: 100%;
    height: 300px;
  }

  .book-title {
    font-size: 24px;
  }

  .book-author {
    font-size: 16px;
  }
}
</style>
