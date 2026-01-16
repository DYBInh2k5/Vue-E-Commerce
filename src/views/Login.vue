<template>
  <div class="container">
    <div class="auth-container">
      <div class="auth-card">
        <h1>{{ isLogin ? 'Đăng nhập' : 'Đăng ký' }}</h1>
        
        <form @submit.prevent="handleSubmit">
          <div v-if="!isLogin" class="form-group">
            <label>Họ tên</label>
            <input v-model="form.name" type="text" placeholder="Nhập họ tên" required>
          </div>
          
          <div class="form-group">
            <label>Email</label>
            <input v-model="form.email" type="email" placeholder="Nhập email" required>
          </div>
          
          <div class="form-group">
            <label>Mật khẩu</label>
            <input v-model="form.password" type="password" placeholder="Nhập mật khẩu" required>
          </div>
          
          <button type="submit" class="btn btn-primary btn-block">
            {{ isLogin ? 'Đăng nhập' : 'Đăng ký' }}
          </button>
        </form>
        
        <p class="toggle-text">
          {{ isLogin ? 'Chưa có tài khoản?' : 'Đã có tài khoản?' }}
          <a @click="isLogin = !isLogin" href="#">
            {{ isLogin ? 'Đăng ký ngay' : 'Đăng nhập' }}
          </a>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useToastStore } from '../stores/toast'

const router = useRouter()
const authStore = useAuthStore()
const toastStore = useToastStore()

const isLogin = ref(true)
const form = ref({
  name: '',
  email: '',
  password: ''
})

function handleSubmit() {
  if (isLogin.value) {
    const success = authStore.login(form.value.email, form.value.password)
    if (success) {
      toastStore.success('Đăng nhập thành công!')
      router.push('/')
    } else {
      toastStore.error('Đăng nhập thất bại!')
    }
  } else {
    const success = authStore.register(form.value.name, form.value.email, form.value.password)
    if (success) {
      toastStore.success('Đăng ký thành công!')
      router.push('/')
    } else {
      toastStore.error('Đăng ký thất bại!')
    }
  }
}
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
}

.auth-card {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  width: 100%;
  max-width: 400px;
}

.auth-card h1 {
  text-align: center;
  margin-bottom: 2rem;
  color: #2c3e50;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.form-group input:focus {
  outline: none;
  border-color: #42b983;
}

.toggle-text {
  text-align: center;
  margin-top: 1.5rem;
  color: #7f8c8d;
}

.toggle-text a {
  color: #42b983;
  cursor: pointer;
  text-decoration: none;
}

.toggle-text a:hover {
  text-decoration: underline;
}
</style>
