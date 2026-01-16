<template>
  <div class="book-list">
    <div class="search-box">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search books by title, author..."
        @keyup.enter="handleSearch"
      />
      <button @click="handleSearch">Search</button>
      <button v-if="searchQuery" @click="clearSearch" class="btn-secondary">Clear</button>
    </div>

    <LoadingSpinner v-if="bookStore.isLoading" message="Loading books..." />

    <div v-else-if="bookStore.error" class="error-message">
      <p>{{ bookStore.error }}</p>
      <button @click="retry">Retry</button>
    </div>

    <div v-else-if="bookStore.books.length === 0" class="empty-state">
      <p>No books found</p>
    </div>

    <div v-else class="books-grid">
      <BookCard
        v-for="book in bookStore.books"
        :key="book.id"
        :book="book"
        @view-details="navigateToBook"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBookStore } from '@/stores/bookStore'
import BookCard from './BookCard.vue'
import LoadingSpinner from './LoadingSpinner.vue'

const router = useRouter()
const bookStore = useBookStore()
const searchQuery = ref('')

const handleSearch = async () => {
  await bookStore.searchBooks(searchQuery.value)
}

const clearSearch = () => {
  searchQuery.value = ''
  bookStore.fetchBooks()
}

const navigateToBook = (bookId: number) => {
  router.push(`/books/${bookId}`)
}

const retry = () => {
  bookStore.fetchBooks()
}
</script>

<style scoped>
.book-list {
  padding: 20px;
}

.search-box {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}

.search-box input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.search-box button {
  padding: 10px 16px;
  background-color: #0066cc;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
}

.search-box button:hover {
  background-color: #0052a3;
}

.btn-secondary {
  background-color: #666 !important;
}

.btn-secondary:hover {
  background-color: #555 !important;
}

.error-message {
  padding: 20px;
  background-color: #fee;
  border: 1px solid #fcc;
  border-radius: 4px;
  color: #c33;
}

.error-message button {
  margin-top: 10px;
  padding: 8px 16px;
  background-color: #c33;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #999;
  font-size: 18px;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
}
</style>
