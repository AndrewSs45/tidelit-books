<template>
  <form @submit.prevent="handleSubmit" class="review-form">
    <div v-if="submitError" class="form-error">
      <p>{{ submitError }}</p>
    </div>

    <div class="form-group">
      <label>
        Rating (Required)
        <RatingStars
          :rating="formData.rating"
          :interactive="true"
          @rating-change="formData.rating = $event"
          class="rating-input"
        />
      </label>
      <span v-if="errors.rating" class="error">{{ errors.rating }}</span>
    </div>

    <div class="form-group">
      <label for="comment">Comment (10-500 characters)</label>
      <textarea
        v-model="formData.comment"
        id="comment"
        placeholder="Write your review..."
        rows="5"
        :disabled="isSubmitting"
      ></textarea>
      <span class="char-count">{{ formData.comment.length }}/500</span>
      <span v-if="errors.comment" class="error">{{ errors.comment }}</span>
    </div>

    <div class="form-group">
      <label for="author">Your Name (Required)</label>
      <input
        v-model="formData.author"
        id="author"
        type="text"
        placeholder="Enter your name"
        :disabled="isSubmitting"
      />
      <span v-if="errors.author" class="error">{{ errors.author }}</span>
    </div>

    <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
      {{ isSubmitting ? '⏳ Submitting...' : '✓ Submit Review' }}
    </button>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { reviewService } from '@/api/reviewService'
import RatingStars from './RatingStars.vue'

interface FormData {
  rating: number
  comment: string
  author: string
}

const props = defineProps<{
  bookId: number
}>()

const emit = defineEmits<{
  reviewCreated: []
}>()

const formData = reactive<FormData>({
  rating: 0,
  comment: '',
  author: '',
})

const errors = reactive<Partial<FormData>>({})
const isSubmitting = ref(false)
const submitError = ref<string | null>(null)

const validateForm = (): boolean => {
  errors.rating = formData.rating < 1 || formData.rating > 5 ? 'Please select a rating' : undefined
  errors.comment =
    formData.comment.length < 10 || formData.comment.length > 500
      ? 'Comment must be between 10 and 500 characters'
      : undefined
  errors.author = !formData.author.trim() ? 'Please enter your name' : undefined

  return !errors.rating && !errors.comment && !errors.author
}

const handleSubmit = async () => {
  submitError.value = null
  
  if (!validateForm()) return

  isSubmitting.value = true
  try {
    await reviewService.createReview({
      book_id: props.bookId,
      rating: formData.rating,
      comment: formData.comment,
      author: formData.author,
    })

    // Reset form
    formData.rating = 0
    formData.comment = ''
    formData.author = ''
    Object.keys(errors).forEach((key) => delete (errors as any)[key])

    emit('reviewCreated')
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : 'Failed to submit review. Please try again.'
    submitError.value = errorMsg
    console.error('Error creating review:', err)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.review-form {
  background-color: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  border: 1px solid #e0e0e0;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #333;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-family: inherit;
  font-size: 14px;
}

.form-group textarea {
  resize: vertical;
}

.char-count {
  display: block;
  font-size: 12px;
  color: #999;
  margin-top: 4px;
}

.error {
  display: block;
  color: #c33;
  font-size: 12px;
  margin-top: 4px;
}

.btn {
  padding: 10px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.2s;
}

.btn-primary {
  background-color: #0066cc;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #0052a3;
}

.btn-primary:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>
