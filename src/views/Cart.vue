<template>
  <div class="container">
    <h1>Giỏ hàng của bạn</h1>
    
    <div v-if="cartStore.items.length === 0" class="empty-cart">
      <p>Giỏ hàng trống</p>
      <router-link to="/products" class="btn btn-primary">Tiếp tục mua sắm</router-link>
    </div>

    <div v-else class="cart-content">
      <div class="cart-items">
        <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
          <img :src="item.image" :alt="item.name">
          <div class="item-info">
            <h3>{{ item.name }}</h3>
            <p class="price">{{ formatPrice(item.price) }}</p>
          </div>
          <div class="quantity-controls">
            <button @click="cartStore.updateQuantity(item.id, item.quantity - 1)" class="btn-qty">-</button>
            <span class="quantity">{{ item.quantity }}</span>
            <button @click="cartStore.updateQuantity(item.id, item.quantity + 1)" class="btn-qty">+</button>
          </div>
          <div class="item-total">
            <p>{{ formatPrice(item.price * item.quantity) }}</p>
            <button @click="cartStore.removeFromCart(item.id)" class="btn-remove">Xóa</button>
          </div>
        </div>
      </div>

      <div class="cart-summary">
        <h2>Tổng đơn hàng</h2>
        <div class="summary-row">
          <span>Tổng sản phẩm:</span>
          <span>{{ cartStore.itemCount }}</span>
        </div>
        <div class="summary-row total">
          <span>Tổng tiền:</span>
          <span>{{ formatPrice(cartStore.totalPrice) }}</span>
        </div>
        <button @click="checkout" class="btn btn-primary btn-block">Thanh toán</button>
        <button @click="cartStore.clearCart" class="btn btn-secondary btn-block">Xóa giỏ hàng</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cart'
import { useAuthStore } from '../stores/auth'
import { useOrdersStore } from '../stores/orders'
import { useToastStore } from '../stores/toast'
import { useRouter } from 'vue-router'

const cartStore = useCartStore()
const authStore = useAuthStore()
const ordersStore = useOrdersStore()
const toastStore = useToastStore()
const router = useRouter()

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}

function checkout() {
  if (!authStore.isAuthenticated) {
    toastStore.info('Vui lòng đăng nhập để thanh toán')
    router.push('/login')
    return
  }
  
  router.push('/checkout')
}
</script>

<style scoped>
h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
}

.empty-cart {
  text-align: center;
  padding: 4rem;
  background: white;
  border-radius: 8px;
}

.empty-cart p {
  font-size: 1.5rem;
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.cart-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  display: grid;
  grid-template-columns: 100px 1fr auto auto;
  gap: 1rem;
  background: white;
  padding: 1rem;
  border-radius: 8px;
  align-items: center;
}

.cart-item img {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 4px;
}

.item-info h3 {
  margin-bottom: 0.5rem;
  color: #2c3e50;
}

.price {
  color: #e74c3c;
  font-weight: bold;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-qty {
  width: 30px;
  height: 30px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1.2rem;
}

.btn-qty:hover {
  background: #f5f5f5;
}

.quantity {
  min-width: 30px;
  text-align: center;
  font-weight: bold;
}

.item-total {
  text-align: right;
}

.item-total p {
  font-size: 1.25rem;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.btn-remove {
  background: none;
  border: none;
  color: #e74c3c;
  cursor: pointer;
  text-decoration: underline;
}

.btn-remove:hover {
  color: #c0392b;
}

.cart-summary {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  height: fit-content;
}

.cart-summary h2 {
  margin-bottom: 1rem;
  color: #2c3e50;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.75rem 0;
  border-bottom: 1px solid #ecf0f1;
}

.summary-row.total {
  font-size: 1.25rem;
  font-weight: bold;
  color: #2c3e50;
  border-bottom: none;
  margin-top: 1rem;
}

.btn-block {
  width: 100%;
  margin-top: 1rem;
}

@media (max-width: 768px) {
  .cart-content {
    grid-template-columns: 1fr;
  }
  
  .cart-item {
    grid-template-columns: 80px 1fr;
    gap: 0.75rem;
  }
  
  .quantity-controls,
  .item-total {
    grid-column: 2;
  }
}
</style>
