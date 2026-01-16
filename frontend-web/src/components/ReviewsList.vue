<template>
  <div class="reviews-list-section">
    <h2>Your Reviews</h2>
    
    <LoadingSpinner v-if="isLoading" message="Loading reviews..." />
    
    <div v-else-if="error" class="error-message">
      <p>{{ error }}</p>
      <button @click="loadReviews" class="btn-retry">Retry</button>
    </div>

    <div v-else-if="reviews.length === 0" class="empty-reviews">
      <p>No reviews yet. Be the first to review a book!</p>
    </div>

    <div v-else class="reviews-container">
      <div v-for="review in reviews" :key="review.id" class="review-card">
        <div class="review-header">
          <div class="review-author-rating">
            <h3 class="review-author">{{ review.author }}</h3>
            <RatingStars :rating="review.rating" :readonly="true" class="review-rating" />
          </div>
          <button 
            v-if="canDelete()" 
            @click="deleteReview(review.id)" 
            class="btn-delete"
            title="Delete this review"
          >
            ✕
          </button>
        </div>
        
        <p v-if="review.bookId" class="review-book-title">
          Reviewed book ID: <strong>#{{ review.bookId }}</strong>
        </p>
        
        <p class="review-comment">{{ review.comment }}</p>
        
        <p class="review-date">{{ formatDate(review.createdAt) }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { reviewService } from '@/api/reviewService'
import type { Review } from '@/types/book'
import RatingStars from './RatingStars.vue'
import LoadingSpinner from './LoadingSpinner.vue'

const reviews = ref<Review[]>([])
const isLoading = ref(false)
const error = ref<string | null>(null)

const loadReviews = async () => {
  isLoading.value = true
  error.value = null
  try {
    reviews.value = await reviewService.getAllReviews()
  } catch (err) {
    error.value = 'Failed to load reviews. Please try again.'
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

const deleteReview = async (reviewId: number) => {
  if (!confirm('Are you sure you want to delete this review?')) {
    return
  }

  try {
    await reviewService.deleteReview(reviewId)
    reviews.value = reviews.value.filter(r => r.id !== reviewId)
  } catch (err) {
    error.value = 'Failed to delete review. Please try again.'
    console.error(err)
  }
}

const canDelete = (): boolean => {
  // Allow deletion of all reviews (can be improved with user auth)
  return true
}

const formatDate = (dateString: string): string => {
  if (!dateString) return 'Unknown date'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

onMounted(() => {
  loadReviews()
})

defineExpose({
  loadReviews,
})
</script>

<style scoped>
.reviews-list-section {
  margin-top: 40px;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
}

.reviews-list-section h2 {
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 24px;
  color: #333;
  border-bottom: 2px solid #007bff;
  padding-bottom: 10px;
}

.empty-reviews {
  text-align: center;
  padding: 40px 20px;
  color: #999;
  font-size: 16px;
}

.reviews-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.review-card {
  background-color: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.review-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.review-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.review-author-rating {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.review-author {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.review-rating {
  display: flex;
  gap: 4px;
}

.btn-delete {
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 50%;
  width: 32px;
  height: 32px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s ease;
  flex-shrink: 0;
}

.btn-delete:hover {
  background-color: #ee5a52;
}

.review-book-title {
  margin: 8px 0;
  font-size: 14px;
  color: #666;
  font-style: italic;
}

.review-comment {
  margin: 12px 0;
  font-size: 14px;
  line-height: 1.6;
  color: #555;
}

.review-date {
  margin-top: 12px;
  font-size: 12px;
  color: #999;
}

.error-message {
  padding: 15px;
  background-color: #ffe6e6;
  border-left: 4px solid #ff6b6b;
  border-radius: 4px;
  color: #d32f2f;
  margin-bottom: 20px;
}

.btn-retry {
  margin-top: 10px;
  padding: 8px 16px;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
}

.btn-retry:hover {
  background-color: #ee5a52;
}
</style>
