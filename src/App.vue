<template>
  <div id="app" :data-theme="themeStore.isDark ? 'dark' : 'light'">
    <header class="header">
      <div class="container">
        <router-link to="/" class="logo">
          <h1>🛒 Vue Shop</h1>
        </router-link>
        <nav class="nav">
          <router-link to="/">Trang chủ</router-link>
          <router-link to="/products">Sản phẩm</router-link>
          <router-link to="/wishlist" class="wishlist-link">
            Yêu thích
            <span v-if="wishlistStore.itemCount > 0" class="badge">{{ wishlistStore.itemCount }}</span>
          </router-link>
          <router-link to="/comparison" class="comparison-link">
            So sánh
            <span v-if="comparisonStore.itemCount > 0" class="badge">{{ comparisonStore.itemCount }}</span>
          </router-link>
          <router-link to="/cart" class="cart-link">
            Giỏ hàng
            <span v-if="cartStore.itemCount > 0" class="badge">{{ cartStore.itemCount }}</span>
          </router-link>
          <router-link v-if="authStore.isAuthenticated" to="/orders">Đơn hàng</router-link>
          <router-link v-if="authStore.isAuthenticated" to="/admin">Admin</router-link>
          <router-link v-if="!authStore.isAuthenticated" to="/login">Đăng nhập</router-link>
          <a v-else @click="handleLogout" href="#" class="logout-link">
            {{ authStore.user?.name }} (Đăng xuất)
          </a>
          <button @click="themeStore.toggleTheme" class="theme-toggle">
            {{ themeStore.isDark ? '☀️' : '🌙' }}
          </button>
        </nav>
      </div>
    </header>

    <main class="main">
      <router-view />
    </main>

    <footer class="footer">
      <div class="container">
        <p>&copy; 2026 Vue Shop - Dự án học Vue.js</p>
      </div>
    </footer>

    <Toast />
  </div>
</template>

<script setup>
import { useCartStore } from './stores/cart'
import { useAuthStore } from './stores/auth'
import { useToastStore } from './stores/toast'
import { useWishlistStore } from './stores/wishlist'
import { useThemeStore } from './stores/theme'
import { useComparisonStore } from './stores/comparison'
import Toast from './components/Toast.vue'
import { useRouter } from 'vue-router'

const cartStore = useCartStore()
const authStore = useAuthStore()
const toastStore = useToastStore()
const wishlistStore = useWishlistStore()
const themeStore = useThemeStore()
const comparisonStore = useComparisonStore()
const router = useRouter()

function handleLogout() {
  authStore.logout()
  toastStore.info('Đã đăng xuất')
  router.push('/')
}
</script>
