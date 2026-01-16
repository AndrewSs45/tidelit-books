<template>
  <div class="book-card">
    <div v-if="book.coverUrl" class="book-cover">
      <img :src="book.coverUrl" :alt="book.title" />
    </div>
    <div class="book-content">
      <h3 class="book-title">{{ book.title }}</h3>
      <p class="book-isbn">ISBN: {{ book.isbn }}</p>
      <p class="book-author">by {{ book.author }}</p>
      <p class="book-description">{{ truncateDescription(book.description) }}</p>
      
      <div class="book-meta">
        <div class="book-rating">
          <RatingStars :rating="calculatedAverageRating" :readonly="true" />
          <span v-if="calculatedAverageRating > 0 && book.reviewCount" class="rating-text">
            {{ calculatedAverageRating.toFixed(1) }} · {{ book.reviewCount }} review<span v-if="book.reviewCount !== 1">s</span>
          </span>
          <span v-else class="rating-text not-rated">Not rated</span>
        </div>
        
        <div v-if="book.viewCount !== undefined" class="book-views">
          <span class="views-icon">👁️</span>
          <span class="views-text">{{ book.viewCount }} view<span v-if="book.viewCount !== 1">s</span></span>
        </div>
      </div>

      <div class="book-actions">
        <button class="btn btn-primary" @click="viewDetails">View Details</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits, computed, onMounted, ref } from 'vue'
import RatingStars from './RatingStars.vue'
import { reviewService } from '@/api/reviewService'
import type { Book, Review } from '@/types/book'

const props = defineProps<{
  book: Book
}>()

const emit = defineEmits<{
  viewDetails: [id: number]
}>()

const reviews = ref<Review[]>([])
const isLoadingReviews = ref(false)

// Computed property para calcular el promedio de ratings
const calculatedAverageRating = computed(() => {
  if (!props.book?.id) return 0
  
  const bookReviews = reviews.value.filter(r => r.bookId === props.book.id)
  
  if (bookReviews.length === 0) {
    return 0
  }
  
  const validReviews = bookReviews.filter(r => r.rating && r.rating > 0)
  if (validReviews.length === 0) {
    return 0
  }
  
  const sum = validReviews.reduce((acc, review) => acc + review.rating, 0)
  return Math.round((sum / validReviews.length) * 10) / 10
})

const viewDetails = () => {
  if (!props.book?.id) return
  emit('viewDetails', props.book.id)
}

const truncateDescription = (text: string, length: number = 100): string => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}

// Load reviews on mount to calculate average
onMounted(async () => {
  isLoadingReviews.value = true
  try {
    reviews.value = await reviewService.getAllReviews()
  } catch (err) {
    console.error('Error loading reviews for BookCard:', err)
    reviews.value = []
  } finally {
    isLoadingReviews.value = false
  }
})
</script>

<style scoped>
.book-card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 16px;
  background-color: white;
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.book-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.book-cover {
  width: 100%;
  height: 200px;
  margin-bottom: 12px;
  overflow: hidden;
  border-radius: 4px;
  background-color: #f0f0f0;
}

.book-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.book-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.book-title {
  margin: 0 0 8px 0;
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.book-isbn {
  font-size: 12px;
  color: #999;
  margin: 4px 0;
}

.book-author {
  margin: 8px 0;
  font-size: 14px;
  font-style: italic;
  color: #666;
}

.book-description {
  margin: 8px 0;
  font-size: 14px;
  color: #555;
  line-height: 1.5;
  flex: 1;
}

.book-meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 12px 0;
  padding: 12px 0;
  border-top: 1px solid #f0f0f0;
  border-bottom: 1px solid #f0f0f0;
}

.book-rating {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rating-text {
  font-size: 13px;
  color: #666;
  font-weight: 500;
}

.rating-text.not-rated {
  color: #999;
  font-style: italic;
}

.book-views {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #666;
}

.views-icon {
  font-size: 16px;
}

.views-text {
  font-weight: 500;
}

.book-actions {
  margin-top: auto;
  padding-top: 12px;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.2s;
  width: 100%;
}

.btn-primary {
  background-color: #0066cc;
  color: white;
}

.btn-primary:hover {
  background-color: #0052a3;
}
</style>
