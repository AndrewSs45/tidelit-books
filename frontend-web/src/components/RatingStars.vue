<template>
  <div class="rating-stars">
    <div class="stars">
      <span
        v-for="star in 5"
        :key="star"
        class="star"
        :class="{ filled: star <= Math.ceil(rating) }"
        @click="!readonly && selectStar(star)"
      >
        ★
      </span>
    </div>
    <span class="rating-value">{{ rating > 0 ? rating.toFixed(1) : 'Not rated' }}</span>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from 'vue'

const props = defineProps<{
  rating: number
  interactive?: boolean
  readonly?: boolean
}>()

const emit = defineEmits<{
  ratingChange: [rating: number]
}>()

const selectStar = (star: number) => {
  if (!props.readonly) {
    emit('ratingChange', star)
  }
}
</script>

<style scoped>
.rating-stars {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stars {
  display: flex;
  gap: 4px;
}

.star {
  font-size: 20px;
  color: #ddd;
  cursor: pointer;
  transition: color 0.2s;
}

.star.filled {
  color: #ffc107;
}

.star:hover {
  color: #ffc107;
}

.rating-value {
  font-size: 14px;
  color: #666;
  font-weight: 500;
}
</style>
