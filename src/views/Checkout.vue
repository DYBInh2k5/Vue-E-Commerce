<template>
  <div class="container">
    <h1>Thanh toán</h1>
    
    <div class="checkout-container">
      <div class="checkout-form">
        <div class="section">
          <h2>Thông tin giao hàng</h2>
          <form @submit.prevent="handleCheckout">
            <div class="form-group">
              <label>Họ tên *</label>
              <input v-model="form.name" type="text" required>
            </div>
            
            <div class="form-group">
              <label>Số điện thoại *</label>
              <input v-model="form.phone" type="tel" required>
            </div>
            
            <div class="form-group">
              <label>Email *</label>
              <input v-model="form.email" type="email" required>
            </div>
            
            <div class="form-group">
              <label>Địa chỉ *</label>
              <textarea v-model="form.address" rows="3" required></textarea>
            </div>
            
            <div class="form-group">
              <label>Ghi chú</label>
              <textarea v-model="form.note" rows="2" placeholder="Ghi chú về đơn hàng (tùy chọn)"></textarea>
            </div>
          </form>
        </div>
        
        <div class="section">
          <h2>Phương thức thanh toán</h2>
          <div class="payment-methods">
            <label class="payment-option">
              <input v-model="form.paymentMethod" type="radio" value="cod" checked>
              <span>💵 Thanh toán khi nhận hàng (COD)</span>
            </label>
            <label class="payment-option">
              <input v-model="form.paymentMethod" type="radio" value="bank">
              <span>🏦 Chuyển khoản ngân hàng</span>
            </label>
            <label class="payment-option">
              <input v-model="form.paymentMethod" type="radio" value="momo">
              <span>📱 Ví MoMo</span>
            </label>
          </div>
        </div>
      </div>
      
      <div class="order-summary">
        <h2>Đơn hàng của bạn</h2>
        
        <div class="summary-items">
          <div v-for="item in cartStore.items" :key="item.id" class="summary-item">
            <img :src="item.image" :alt="item.name">
            <div class="item-info">
              <p class="item-name">{{ item.name }}</p>
              <p class="item-quantity">x{{ item.quantity }}</p>
            </div>
            <p class="item-price">{{ formatPrice(item.price * item.quantity) }}</p>
          </div>
        </div>
        
        <div class="summary-totals">
          <div class="summary-row">
            <span>Tạm tính:</span>
            <span>{{ formatPrice(cartStore.totalPrice) }}</span>
          </div>
          <div class="summary-row">
            <span>Phí vận chuyển:</span>
            <span>{{ formatPrice(shippingFee) }}</span>
          </div>
          
          <!-- Coupon Section -->
          <div class="coupon-section">
            <div v-if="!couponsStore.appliedCoupon" class="coupon-input">
              <input 
                v-model="couponCode" 
                type="text" 
                placeholder="Nhập mã giảm giá"
                @keyup.enter="applyCoupon"
              >
              <button @click="applyCoupon" class="btn btn-secondary btn-sm">Áp dụng</button>
            </div>
            <div v-else class="coupon-applied">
              <span class="coupon-badge">
                🎁 {{ couponsStore.appliedCoupon.code }}
                <button @click="removeCoupon" class="remove-coupon">✕</button>
              </span>
              <p class="coupon-desc">{{ couponsStore.appliedCoupon.description }}</p>
            </div>
          </div>
          
          <div v-if="couponsStore.appliedCoupon" class="summary-row discount">
            <span>Giảm giá:</span>
            <span>-{{ formatPrice(discount) }}</span>
          </div>
          
          <div class="summary-row total">
            <span>Tổng cộng:</span>
            <span>{{ formatPrice(finalTotal) }}</span>
          </div>
        </div>
        
        <button @click="handleCheckout" class="btn btn-primary btn-block">
          Đặt hàng
        </button>
        <router-link to="/cart" class="btn btn-secondary btn-block">
          Quay lại giỏ hàng
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { useOrdersStore } from '../stores/orders'
import { useToastStore } from '../stores/toast'
import { useCouponsStore } from '../stores/coupons'

const router = useRouter()
const cartStore = useCartStore()
const ordersStore = useOrdersStore()
const toastStore = useToastStore()
const couponsStore = useCouponsStore()

const shippingFee = 30000
const couponCode = ref('')

const form = ref({
  name: '',
  phone: '',
  email: '',
  address: '',
  note: '',
  paymentMethod: 'cod'
})

const discount = computed(() => {
  return couponsStore.calculateDiscount(cartStore.totalPrice)
})

const finalTotal = computed(() => {
  return cartStore.totalPrice + shippingFee - discount.value
})

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}

function applyCoupon() {
  if (!couponCode.value.trim()) {
    toastStore.error('Vui lòng nhập mã giảm giá')
    return
  }
  
  const result = couponsStore.applyCoupon(couponCode.value)
  if (result.success) {
    toastStore.success(`Áp dụng mã ${result.coupon.code} thành công!`)
    couponCode.value = ''
  } else {
    toastStore.error(result.message)
  }
}

function removeCoupon() {
  couponsStore.removeCoupon()
  toastStore.info('Đã xóa mã giảm giá')
}

function handleCheckout() {
  if (!form.value.name || !form.value.phone || !form.value.email || !form.value.address) {
    toastStore.error('Vui lòng điền đầy đủ thông tin!')
    return
  }
  
  ordersStore.addOrder(cartStore.items, finalTotal.value)
  toastStore.success('Đặt hàng thành công! Cảm ơn bạn đã mua hàng.')
  cartStore.clearCart()
  couponsStore.removeCoupon()
  router.push('/orders')
}
</script>

<style scoped>
h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
}

.checkout-container {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

.checkout-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.section {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
}

.section h2 {
  margin-bottom: 1.5rem;
  color: #2c3e50;
  font-size: 1.25rem;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  font-family: inherit;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #42b983;
}

.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.payment-option {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  border: 2px solid #ecf0f1;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
}

.payment-option:hover {
  border-color: #42b983;
}

.payment-option input[type="radio"] {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.payment-option span {
  font-size: 1rem;
}

.order-summary {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  height: fit-content;
  position: sticky;
  top: 20px;
}

.order-summary h2 {
  margin-bottom: 1.5rem;
  color: #2c3e50;
  font-size: 1.25rem;
}

.summary-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #ecf0f1;
}

.summary-item {
  display: grid;
  grid-template-columns: 50px 1fr auto;
  gap: 0.75rem;
  align-items: center;
}

.summary-item img {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 4px;
}

.item-name {
  font-size: 0.9rem;
  color: #2c3e50;
}

.item-quantity {
  font-size: 0.8rem;
  color: #7f8c8d;
}

.item-price {
  font-weight: bold;
  color: #e74c3c;
  font-size: 0.9rem;
}

.summary-totals {
  margin-bottom: 1.5rem;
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
  margin-top: 0.5rem;
}

.summary-row.total span:last-child {
  color: #e74c3c;
}

@media (max-width: 968px) {
  .checkout-container {
    grid-template-columns: 1fr;
  }
  
  .order-summary {
    position: static;
  }
}
</style>


.coupon-section {
  padding: 1rem 0;
  border-bottom: 1px solid #ecf0f1;
  margin-bottom: 0.5rem;
}

.coupon-input {
  display: flex;
  gap: 0.5rem;
}

.coupon-input input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 0.9rem;
}

.coupon-input input:focus {
  outline: none;
  border-color: #42b983;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.coupon-applied {
  text-align: center;
}

.coupon-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: #42b983;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.remove-coupon {
  background: rgba(255,255,255,0.3);
  border: none;
  color: white;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.remove-coupon:hover {
  background: rgba(255,255,255,0.5);
}

.coupon-desc {
  font-size: 0.875rem;
  color: #7f8c8d;
}

.summary-row.discount {
  color: #42b983;
  font-weight: 600;
}
