<template>
  <div class="review-card">
    <div class="review-header">
      <div class="reviewer-info">
        <h4>{{ review.author }}</h4>
        <RatingStars :rating="review.rating" :interactive="false" />
        <span class="review-date">{{ formatDate(review.createdAt) }}</span>
      </div>
    </div>

    <div class="review-body">
      <p>{{ review.comment }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import RatingStars from './RatingStars.vue'
import type { Review } from '@/types/book'

defineProps<{
  review: Review
}>()

const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date)
  } catch {
    return dateString
  }
}
</script>

<style scoped>
.review-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 12px;
  transition: box-shadow 0.2s ease;
}

.review-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.review-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
}

.reviewer-info h4 {
  margin: 0 0 4px 0;
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
}

.review-date {
  display: inline-block;
  margin-top: 4px;
  font-size: 12px;
  color: #6b7280;
}

.review-body {
  line-height: 1.6;
  color: #374151;
  font-size: 14px;
}

.review-body p {
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
}

@media (max-width: 768px) {
  .review-card {
    padding: 12px;
    margin-bottom: 10px;
  }

  .review-header {
    margin-bottom: 10px;
  }

  .reviewer-info h4 {
    font-size: 13px;
  }

  .review-body {
    font-size: 13px;
  }
}
</style>
