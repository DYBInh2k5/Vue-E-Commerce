<template>
  <div class="container">
    <h1>❤️ Danh sách yêu thích</h1>
    
    <div v-if="wishlistStore.items.length === 0" class="empty-wishlist">
      <p>Chưa có sản phẩm yêu thích</p>
      <router-link to="/products" class="btn btn-primary">Khám phá sản phẩm</router-link>
    </div>

    <div v-else class="product-grid">
      <div v-for="product in wishlistStore.items" :key="product.id" class="product-card">
        <button @click="removeFromWishlist(product.id)" class="remove-btn">✕</button>
        <img :src="product.image" :alt="product.name">
        <span class="category">{{ product.category }}</span>
        <h3>{{ product.name }}</h3>
        <p class="description">{{ product.description }}</p>
        <p class="price">{{ formatPrice(product.price) }}</p>
        <div class="actions">
          <router-link :to="`/products/${product.id}`" class="btn btn-secondary">Chi tiết</router-link>
          <button @click="addToCart(product)" class="btn btn-primary">Thêm vào giỏ</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useWishlistStore } from '../stores/wishlist'
import { useCartStore } from '../stores/cart'
import { useToastStore } from '../stores/toast'

const wishlistStore = useWishlistStore()
const cartStore = useCartStore()
const toastStore = useToastStore()

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}

function removeFromWishlist(productId) {
  wishlistStore.removeFromWishlist(productId)
  toastStore.info('Đã xóa khỏi danh sách yêu thích')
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

.empty-wishlist {
  text-align: center;
  padding: 4rem;
  background: white;
  border-radius: 8px;
}

.empty-wishlist p {
  font-size: 1.5rem;
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
}

.product-card {
  position: relative;
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
}

.remove-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: #e74c3c;
  color: white;
  cursor: pointer;
  font-size: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.remove-btn:hover {
  background: #c0392b;
}

.product-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.category {
  display: inline-block;
  background: #3498db;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.875rem;
  margin-bottom: 0.5rem;
}

.product-card h3 {
  margin-bottom: 0.5rem;
  color: #2c3e50;
}

.description {
  color: #7f8c8d;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}

.price {
  font-size: 1.5rem;
  color: #e74c3c;
  font-weight: bold;
  margin-bottom: 1rem;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.actions .btn {
  flex: 1;
}
</style>
