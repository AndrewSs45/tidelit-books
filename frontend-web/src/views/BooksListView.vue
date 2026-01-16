<template>
  <div class="books-list-view">
    <h1>Tidelit Books</h1>
    <BookList />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useBookStore } from '@/stores/bookStore'
import BookList from '@/components/BookList.vue'

const bookStore = useBookStore()

onMounted(() => {
  bookStore.fetchBooks()
})
</script>

<style scoped>
.books-list-view {
  padding: 20px;
}

h1 {
  color: #333;
  margin-bottom: 24px;
}
</style>
