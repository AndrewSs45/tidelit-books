import { createRouter, createWebHistory } from 'vue-router'
import BooksListView from '@/views/BooksListView.vue'
import BookDetailView from '@/views/BookDetailView.vue'

const routes = [
  {
    path: '/',
    name: 'BooksListView',
    component: BooksListView,
  },
  {
    path: '/books/:id',
    name: 'BookDetailView',
    component: BookDetailView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
