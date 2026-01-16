<template>
  <div class="container">
    <div v-if="!authStore.isAuthenticated" class="not-authorized">
      <h1>⚠️ Không có quyền truy cập</h1>
      <p>Vui lòng đăng nhập để truy cập trang quản trị</p>
      <router-link to="/login" class="btn btn-primary">Đăng nhập</router-link>
    </div>

    <div v-else class="admin-dashboard">
      <h1>🎛️ Admin Dashboard</h1>
      
      <!-- Statistics -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">📦</div>
          <div class="stat-info">
            <h3>{{ productsStore.products.length }}</h3>
            <p>Sản phẩm</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">🛒</div>
          <div class="stat-info">
            <h3>{{ ordersStore.orders.length }}</h3>
            <p>Đơn hàng</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">💰</div>
          <div class="stat-info">
            <h3>{{ formatPrice(totalRevenue) }}</h3>
            <p>Doanh thu</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">⭐</div>
          <div class="stat-info">
            <h3>{{ totalReviews }}</h3>
            <p>Đánh giá</p>
          </div>
        </div>
      </div>

      <!-- Product Management -->
      <div class="admin-section">
        <div class="section-header">
          <h2>Quản lý sản phẩm</h2>
          <button @click="showAddProduct = true" class="btn btn-primary">+ Thêm sản phẩm</button>
        </div>

        <div class="products-table">
          <table>
            <thead>
              <tr>
                <th>Hình ảnh</th>
                <th>Tên sản phẩm</th>
                <th>Danh mục</th>
                <th>Giá</th>
                <th>Đánh giá</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="product in productsStore.products" :key="product.id">
                <td><img :src="product.image" :alt="product.name" class="product-thumb"></td>
                <td>{{ product.name }}</td>
                <td><span class="category-badge">{{ product.category }}</span></td>
                <td class="price-cell">{{ formatPrice(product.price) }}</td>
                <td>
                  <span class="rating-badge">
                    ⭐ {{ reviewsStore.getAverageRating(product.id) || 'N/A' }}
                  </span>
                </td>
                <td>
                  <button @click="editProduct(product)" class="btn-icon">✏️</button>
                  <button @click="deleteProduct(product.id)" class="btn-icon danger">🗑️</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add/Edit Product Modal -->
      <div v-if="showAddProduct" class="modal-overlay" @click="showAddProduct = false">
        <div class="modal-content" @click.stop>
          <h2>{{ editingProduct ? 'Chỉnh sửa' : 'Thêm' }} sản phẩm</h2>
          <form @submit.prevent="saveProduct">
            <div class="form-group">
              <label>Tên sản phẩm *</label>
              <input v-model="productForm.name" type="text" required>
            </div>
            <div class="form-group">
              <label>Giá *</label>
              <input v-model.number="productForm.price" type="number" required>
            </div>
            <div class="form-group">
              <label>Danh mục *</label>
              <select v-model="productForm.category" required>
                <option value="Laptop">Laptop</option>
                <option value="Điện thoại">Điện thoại</option>
                <option value="Tablet">Tablet</option>
                <option value="Phụ kiện">Phụ kiện</option>
              </select>
            </div>
            <div class="form-group">
              <label>Mô tả *</label>
              <textarea v-model="productForm.description" rows="3" required></textarea>
            </div>
            <div class="form-group">
              <label>URL hình ảnh *</label>
              <input v-model="productForm.image" type="text" required>
            </div>
            <div class="modal-actions">
              <button type="submit" class="btn btn-primary">Lưu</button>
              <button type="button" @click="cancelEdit" class="btn btn-secondary">Hủy</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useProductsStore } from '../stores/products'
import { useOrdersStore } from '../stores/orders'
import { useReviewsStore } from '../stores/reviews'
import { useToastStore } from '../stores/toast'

const authStore = useAuthStore()
const productsStore = useProductsStore()
const ordersStore = useOrdersStore()
const reviewsStore = useReviewsStore()
const toastStore = useToastStore()

const showAddProduct = ref(false)
const editingProduct = ref(null)
const productForm = ref({
  name: '',
  price: 0,
  category: 'Laptop',
  description: '',
  image: ''
})

const totalRevenue = computed(() => {
  return ordersStore.orders.reduce((sum, order) => sum + order.total, 0)
})

const totalReviews = computed(() => {
  return Object.values(reviewsStore.reviews).reduce((sum, reviews) => sum + reviews.length, 0)
})

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}

function editProduct(product) {
  editingProduct.value = product
  productForm.value = { ...product }
  showAddProduct.value = true
}

function cancelEdit() {
  showAddProduct.value = false
  editingProduct.value = null
  productForm.value = {
    name: '',
    price: 0,
    category: 'Laptop',
    description: '',
    image: ''
  }
}

function saveProduct() {
  if (editingProduct.value) {
    productsStore.updateProduct(editingProduct.value.id, productForm.value)
    toastStore.success('Cập nhật sản phẩm thành công!')
  } else {
    productsStore.addProduct(productForm.value)
    toastStore.success('Thêm sản phẩm thành công!')
  }
  cancelEdit()
}

function deleteProduct(productId) {
  if (confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
    productsStore.deleteProduct(productId)
    toastStore.success('Đã xóa sản phẩm!')
  }
}
</script>

<style scoped>
h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
}

.not-authorized {
  text-align: center;
  padding: 4rem;
  background: white;
  border-radius: 8px;
}

.not-authorized h1 {
  margin-bottom: 1rem;
}

.not-authorized p {
  font-size: 1.25rem;
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.stat-card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.stat-icon {
  font-size: 3rem;
}

.stat-info h3 {
  font-size: 2rem;
  color: #2c3e50;
  margin-bottom: 0.25rem;
}

.stat-info p {
  color: #7f8c8d;
  font-size: 1rem;
}

.admin-section {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  margin-bottom: 2rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.section-header h2 {
  color: #2c3e50;
}

.products-table {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: #f8f9fa;
}

th, td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #ecf0f1;
}

th {
  font-weight: 600;
  color: #2c3e50;
}

.product-thumb {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 4px;
}

.category-badge {
  background: #3498db;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.875rem;
}

.price-cell {
  color: #e74c3c;
  font-weight: bold;
}

.rating-badge {
  background: #f39c12;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.875rem;
}

.btn-icon {
  background: none;
  border: none;
  font-size: 1.25rem;
  cursor: pointer;
  padding: 0.25rem;
  margin: 0 0.25rem;
}

.btn-icon:hover {
  transform: scale(1.2);
}

.btn-icon.danger:hover {
  filter: brightness(1.2);
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-content h2 {
  margin-bottom: 1.5rem;
  color: #2c3e50;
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
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  font-family: inherit;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: #42b983;
}

.modal-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
}

.modal-actions .btn {
  flex: 1;
}
</style>
