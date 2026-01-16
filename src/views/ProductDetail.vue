<template>
  <div class="container">
    <div v-if="product" class="product-detail">
      <div class="product-image">
        <img :src="product.image" :alt="product.name">
      </div>
      <div class="product-info">
        <span class="category">{{ product.category }}</span>
        <h1>{{ product.name }}</h1>
        
        <div class="rating">
          <span class="stars">{{ '⭐'.repeat(Math.round(averageRating)) }}</span>
          <span class="rating-text">{{ averageRating }} / 5 ({{ productReviews.length }} đánh giá)</span>
        </div>
        
        <p class="description">{{ product.description }}</p>
        <p class="price">{{ formatPrice(product.price) }}</p>
        
        <div class="actions">
          <button @click="addToCart(product)" class="btn btn-primary">Thêm vào giỏ hàng</button>
          <button @click="toggleWishlist" :class="['btn', isInWishlist ? 'btn-danger' : 'btn-secondary']">
            {{ isInWishlist ? '❤️ Đã yêu thích' : '🤍 Yêu thích' }}
          </button>
          <router-link to="/products" class="btn btn-secondary">Quay lại</router-link>
        </div>
      </div>
    </div>
    
    <!-- Reviews Section -->
    <div v-if="product" class="reviews-section">
      <h2>Đánh giá sản phẩm</h2>
      
      <div v-if="authStore.isAuthenticated" class="review-form">
        <h3>Viết đánh giá của bạn</h3>
        <div class="rating-input">
          <label>Đánh giá:</label>
          <div class="stars-input">
            <span 
              v-for="star in 5" 
              :key="star"
              @click="newReview.rating = star"
              :class="['star', { active: star <= newReview.rating }]"
            >
              ⭐
            </span>
          </div>
        </div>
        <textarea 
          v-model="newReview.comment" 
          placeholder="Chia sẻ trải nghiệm của bạn..."
          rows="4"
        ></textarea>
        <button @click="submitReview" class="btn btn-primary">Gửi đánh giá</button>
      </div>
      <div v-else class="login-prompt">
        <p>Vui lòng <router-link to="/login">đăng nhập</router-link> để đánh giá sản phẩm</p>
      </div>
      
      <div class="reviews-list">
        <div v-if="productReviews.length === 0" class="no-reviews">
          <p>Chưa có đánh giá nào</p>
        </div>
        <div v-else>
          <div v-for="review in productReviews" :key="review.id" class="review-item">
            <div class="review-header">
              <strong>{{ review.user }}</strong>
              <span class="review-date">{{ review.date }}</span>
            </div>
            <div class="review-rating">{{ '⭐'.repeat(review.rating) }}</div>
            <p class="review-comment">{{ review.comment }}</p>
          </div>
        </div>
      </div>
    </div>
    
    <div v-else class="not-found">
      <h2>Không tìm thấy sản phẩm</h2>
      <router-link to="/products" class="btn btn-primary">Quay lại danh sách</router-link>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useProductsStore } from '../stores/products'
import { useCartStore } from '../stores/cart'
import { useToastStore } from '../stores/toast'
import { useWishlistStore } from '../stores/wishlist'
import { useReviewsStore } from '../stores/reviews'
import { useAuthStore } from '../stores/auth'

const route = useRoute()
const productsStore = useProductsStore()
const cartStore = useCartStore()
const toastStore = useToastStore()
const wishlistStore = useWishlistStore()
const reviewsStore = useReviewsStore()
const authStore = useAuthStore()

const newReview = ref({
  rating: 5,
  comment: ''
})

const product = computed(() => {
  return productsStore.getProductById(route.params.id)
})

const isInWishlist = computed(() => {
  return product.value ? wishlistStore.isInWishlist(product.value.id) : false
})

const productReviews = computed(() => {
  return product.value ? reviewsStore.getReviewsByProductId(product.value.id) : []
})

const averageRating = computed(() => {
  return product.value ? reviewsStore.getAverageRating(product.value.id) : 0
})

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}

function addToCart(product) {
  cartStore.addToCart(product)
  toastStore.success(`Đã thêm ${product.name} vào giỏ hàng!`)
}

function toggleWishlist() {
  if (!product.value) return
  
  if (isInWishlist.value) {
    wishlistStore.removeFromWishlist(product.value.id)
    toastStore.info('Đã xóa khỏi danh sách yêu thích')
  } else {
    wishlistStore.addToWishlist(product.value)
    toastStore.success('Đã thêm vào danh sách yêu thích!')
  }
}

function submitReview() {
  if (!newReview.value.comment.trim()) {
    toastStore.error('Vui lòng nhập nội dung đánh giá')
    return
  }
  
  reviewsStore.addReview(product.value.id, {
    user: authStore.user.name,
    rating: newReview.value.rating,
    comment: newReview.value.comment
  })
  
  toastStore.success('Cảm ơn bạn đã đánh giá!')
  newReview.value = { rating: 5, comment: '' }
}
</script>

<style scoped>
.product-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  background: white;
  padding: 2rem;
  border-radius: 8px;
}

.product-image img {
  width: 100%;
  border-radius: 8px;
}

.product-info {
  display: flex;
  flex-direction: column;
}

.category {
  display: inline-block;
  background: #3498db;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-size: 0.875rem;
  margin-bottom: 1rem;
  width: fit-content;
}

.product-info h1 {
  font-size: 2rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.description {
  color: #7f8c8d;
  margin-bottom: 2rem;
  line-height: 1.8;
}

.price {
  font-size: 2rem;
  color: #e74c3c;
  font-weight: bold;
  margin-bottom: 2rem;
}

.actions {
  display: flex;
  gap: 1rem;
}

.not-found {
  text-align: center;
  padding: 4rem;
  background: white;
  border-radius: 8px;
}

.not-found h2 {
  margin-bottom: 2rem;
  color: #7f8c8d;
}

@media (max-width: 768px) {
  .product-detail {
    grid-template-columns: 1fr;
  }
}
</style>


.rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.stars {
  font-size: 1.25rem;
}

.rating-text {
  color: #7f8c8d;
  font-size: 0.9rem;
}

.reviews-section {
  margin-top: 3rem;
  background: white;
  padding: 2rem;
  border-radius: 8px;
}

.reviews-section h2 {
  margin-bottom: 2rem;
  color: #2c3e50;
}

.review-form {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.review-form h3 {
  margin-bottom: 1rem;
  color: #2c3e50;
  font-size: 1.1rem;
}

.rating-input {
  margin-bottom: 1rem;
}

.rating-input label {
  display: block;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  font-weight: 500;
}

.stars-input {
  display: flex;
  gap: 0.25rem;
}

.star {
  font-size: 2rem;
  cursor: pointer;
  opacity: 0.3;
  transition: opacity 0.2s;
}

.star.active {
  opacity: 1;
}

.star:hover {
  opacity: 0.7;
}

.review-form textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  font-family: inherit;
  margin-bottom: 1rem;
}

.review-form textarea:focus {
  outline: none;
  border-color: #42b983;
}

.login-prompt {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  text-align: center;
  margin-bottom: 2rem;
}

.login-prompt a {
  color: #42b983;
  text-decoration: none;
  font-weight: 500;
}

.login-prompt a:hover {
  text-decoration: underline;
}

.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.no-reviews {
  text-align: center;
  padding: 2rem;
  color: #7f8c8d;
}

.review-item {
  padding: 1.5rem;
  border: 1px solid #ecf0f1;
  border-radius: 8px;
}

.review-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.review-header strong {
  color: #2c3e50;
}

.review-date {
  color: #7f8c8d;
  font-size: 0.875rem;
}

.review-rating {
  margin-bottom: 0.75rem;
  font-size: 1.1rem;
}

.review-comment {
  color: #555;
  line-height: 1.6;
}
