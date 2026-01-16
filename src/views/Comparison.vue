<template>
  <div class="container">
    <h1>So sánh sản phẩm</h1>
    
    <div v-if="comparisonStore.items.length === 0" class="empty-comparison">
      <p>Chưa có sản phẩm để so sánh</p>
      <p class="hint">Thêm tối đa {{ comparisonStore.maxItems }} sản phẩm để so sánh</p>
      <router-link to="/products" class="btn btn-primary">Khám phá sản phẩm</router-link>
    </div>

    <div v-else class="comparison-container">
      <div class="comparison-actions">
        <p>{{ comparisonStore.itemCount }}/{{ comparisonStore.maxItems }} sản phẩm</p>
        <button @click="clearAll" class="btn btn-secondary">Xóa tất cả</button>
      </div>

      <div class="comparison-table">
        <div class="comparison-row header">
          <div class="comparison-label"></div>
          <div v-for="product in comparisonStore.items" :key="product.id" class="comparison-cell">
            <button @click="removeProduct(product.id)" class="remove-btn">✕</button>
            <img :src="product.image" :alt="product.name">
            <h3>{{ product.name }}</h3>
          </div>
        </div>

        <div class="comparison-row">
          <div class="comparison-label">Giá</div>
          <div v-for="product in comparisonStore.items" :key="product.id" class="comparison-cell">
            <p class="price">{{ formatPrice(product.price) }}</p>
          </div>
        </div>

        <div class="comparison-row">
          <div class="comparison-label">Danh mục</div>
          <div v-for="product in comparisonStore.items" :key="product.id" class="comparison-cell">
            <span class="category">{{ product.category }}</span>
          </div>
        </div>

        <div class="comparison-row">
          <div class="comparison-label">Mô tả</div>
          <div v-for="product in comparisonStore.items" :key="product.id" class="comparison-cell">
            <p class="description">{{ product.description }}</p>
          </div>
        </div>

        <div class="comparison-row">
          <div class="comparison-label">Đánh giá</div>
          <div v-for="product in comparisonStore.items" :key="product.id" class="comparison-cell">
            <div class="rating">
              <span>{{ '⭐'.repeat(Math.round(reviewsStore.getAverageRating(product.id) || 4)) }}</span>
              <span class="rating-text">{{ reviewsStore.getAverageRating(product.id) || 4 }}/5</span>
            </div>
          </div>
        </div>

        <div class="comparison-row">
          <div class="comparison-label">Hành động</div>
          <div v-for="product in comparisonStore.items" :key="product.id" class="comparison-cell">
            <button @click="addToCart(product)" class="btn btn-primary btn-sm">Thêm vào giỏ</button>
            <router-link :to="`/products/${product.id}`" class="btn btn-secondary btn-sm">Chi tiết</router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useComparisonStore } from '../stores/comparison'
import { useCartStore } from '../stores/cart'
import { useToastStore } from '../stores/toast'
import { useReviewsStore } from '../stores/reviews'

const comparisonStore = useComparisonStore()
const cartStore = useCartStore()
const toastStore = useToastStore()
const reviewsStore = useReviewsStore()

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}

function removeProduct(productId) {
  comparisonStore.removeFromComparison(productId)
  toastStore.info('Đã xóa khỏi danh sách so sánh')
}

function clearAll() {
  comparisonStore.clearComparison()
  toastStore.info('Đã xóa tất cả sản phẩm so sánh')
}

function addToCart(product) {
  cartStore.addToCart(product)
  toastStore.success(`Đã thêm ${product.name} vào giỏ hàng!`)
}
</script>

<style scoped>
h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
}

.empty-comparison {
  text-align: center;
  padding: 4rem;
  background: white;
  border-radius: 8px;
}

.empty-comparison p {
  font-size: 1.5rem;
  color: #7f8c8d;
  margin-bottom: 1rem;
}

.hint {
  font-size: 1rem !important;
  color: #95a5a6 !important;
  margin-bottom: 2rem !important;
}

.comparison-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: white;
  border-radius: 8px;
}

.comparison-table {
  background: white;
  border-radius: 8px;
  overflow-x: auto;
}

.comparison-row {
  display: grid;
  grid-template-columns: 150px repeat(auto-fit, minmax(250px, 1fr));
  border-bottom: 1px solid #ecf0f1;
}

.comparison-row:last-child {
  border-bottom: none;
}

.comparison-row.header {
  background: #f8f9fa;
}

.comparison-label {
  padding: 1.5rem;
  font-weight: bold;
  color: #2c3e50;
  display: flex;
  align-items: center;
  border-right: 1px solid #ecf0f1;
}

.comparison-cell {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  position: relative;
  border-right: 1px solid #ecf0f1;
}

.comparison-cell:last-child {
  border-right: none;
}

.remove-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 25px;
  height: 25px;
  border-radius: 50%;
  border: none;
  background: #e74c3c;
  color: white;
  cursor: pointer;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.remove-btn:hover {
  background: #c0392b;
}

.comparison-cell img {
  width: 150px;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
}

.comparison-cell h3 {
  text-align: center;
  color: #2c3e50;
  font-size: 1rem;
}

.price {
  font-size: 1.5rem;
  color: #e74c3c;
  font-weight: bold;
}

.category {
  background: #3498db;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-size: 0.875rem;
}

.description {
  text-align: center;
  color: #7f8c8d;
  font-size: 0.9rem;
}

.rating {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.rating-text {
  color: #7f8c8d;
  font-size: 0.9rem;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

@media (max-width: 968px) {
  .comparison-row {
    grid-template-columns: 1fr;
  }
  
  .comparison-label {
    border-right: none;
    border-bottom: 1px solid #ecf0f1;
    background: #f8f9fa;
  }
  
  .comparison-cell {
    border-right: none;
  }
}
</style>
