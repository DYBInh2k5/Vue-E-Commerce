<template>
  <div class="container">
    <h1>Lịch sử đơn hàng</h1>
    
    <div v-if="!authStore.isAuthenticated" class="not-logged-in">
      <p>Vui lòng đăng nhập để xem lịch sử đơn hàng</p>
      <router-link to="/login" class="btn btn-primary">Đăng nhập</router-link>
    </div>
    
    <div v-else-if="ordersStore.orders.length === 0" class="empty-orders">
      <p>Bạn chưa có đơn hàng nào</p>
      <router-link to="/products" class="btn btn-primary">Mua sắm ngay</router-link>
    </div>
    
    <div v-else class="orders-list">
      <div v-for="order in ordersStore.orders" :key="order.id" class="order-card">
        <div class="order-header">
          <div>
            <h3>Đơn hàng #{{ order.id }}</h3>
            <p class="order-date">{{ order.date }}</p>
          </div>
          <span :class="['status', order.status]">{{ order.status }}</span>
        </div>
        
        <div class="order-items">
          <div v-for="item in order.items" :key="item.id" class="order-item">
            <img :src="item.image" :alt="item.name">
            <div class="item-details">
              <p class="item-name">{{ item.name }}</p>
              <p class="item-quantity">Số lượng: {{ item.quantity }}</p>
            </div>
            <p class="item-price">{{ formatPrice(item.price * item.quantity) }}</p>
          </div>
        </div>
        
        <div class="order-total">
          <span>Tổng cộng:</span>
          <span class="total-price">{{ formatPrice(order.total) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useOrdersStore } from '../stores/orders'
import { useAuthStore } from '../stores/auth'

const ordersStore = useOrdersStore()
const authStore = useAuthStore()

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}
</script>

<style scoped>
h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
}

.not-logged-in,
.empty-orders {
  text-align: center;
  padding: 4rem;
  background: white;
  border-radius: 8px;
}

.not-logged-in p,
.empty-orders p {
  font-size: 1.25rem;
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.order-card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #ecf0f1;
}

.order-header h3 {
  color: #2c3e50;
  margin-bottom: 0.25rem;
}

.order-date {
  color: #7f8c8d;
  font-size: 0.9rem;
}

.status {
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-size: 0.875rem;
  font-weight: 500;
  background: #3498db;
  color: white;
}

.order-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1rem;
}

.order-item {
  display: grid;
  grid-template-columns: 60px 1fr auto;
  gap: 1rem;
  align-items: center;
}

.order-item img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 4px;
}

.item-name {
  font-weight: 500;
  color: #2c3e50;
}

.item-quantity {
  color: #7f8c8d;
  font-size: 0.9rem;
}

.item-price {
  font-weight: bold;
  color: #e74c3c;
}

.order-total {
  display: flex;
  justify-content: space-between;
  padding-top: 1rem;
  border-top: 2px solid #ecf0f1;
  font-size: 1.25rem;
  font-weight: bold;
  color: #2c3e50;
}

.total-price {
  color: #e74c3c;
}
</style>
