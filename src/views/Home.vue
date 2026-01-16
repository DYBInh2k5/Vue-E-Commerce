<template>
  <div class="container">
    <section class="hero">
      <h1>Chào mừng đến Vue Shop</h1>
      <p>Khám phá các sản phẩm công nghệ tốt nhất</p>
      <router-link to="/products" class="btn btn-primary">Xem sản phẩm</router-link>
    </section>

    <section class="featured">
      <h2>Sản phẩm nổi bật</h2>
      <div class="product-grid">
        <div v-for="product in featuredProducts" :key="product.id" class="product-card">
          <img :src="product.image" :alt="product.name">
          <h3>{{ product.name }}</h3>
          <p class="price">{{ formatPrice(product.price) }}</p>
          <router-link :to="`/products/${product.id}`" class="btn btn-primary">Xem chi tiết</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useProductsStore } from '../stores/products'

const productsStore = useProductsStore()

const featuredProducts = computed(() => {
  return productsStore.products.slice(0, 3)
})

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price)
}
</script>

<style scoped>
.hero {
  text-align: center;
  padding: 4rem 0;
  background: white;
  border-radius: 8px;
  margin-bottom: 3rem;
}

.hero h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.hero p {
  font-size: 1.25rem;
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.featured h2 {
  text-align: center;
  margin-bottom: 2rem;
  font-size: 2rem;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.product-card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
}

.product-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.product-card h3 {
  margin-bottom: 0.5rem;
  color: #2c3e50;
}

.price {
  font-size: 1.25rem;
  color: #e74c3c;
  font-weight: bold;
  margin-bottom: 1rem;
}
</style>
