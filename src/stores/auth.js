import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isAuthenticated = ref(false)

  function login(email, password) {
    // Demo login - trong thực tế sẽ gọi API
    if (email && password) {
      user.value = {
        id: 1,
        name: 'Người dùng',
        email: email
      }
      isAuthenticated.value = true
      return true
    }
    return false
  }

  function register(name, email, password) {
    // Demo register
    if (name && email && password) {
      user.value = {
        id: 1,
        name: name,
        email: email
      }
      isAuthenticated.value = true
      return true
    }
    return false
  }

  function logout() {
    user.value = null
    isAuthenticated.value = false
  }

  return {
    user,
    isAuthenticated,
    login,
    register,
    logout
  }
})
