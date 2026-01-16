import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useWishlistStore = defineStore('wishlist', () => {
  const items = ref([])

  const itemCount = computed(() => items.value.length)

  function addToWishlist(product) {
    const exists = items.value.find(item => item.id === product.id)
    if (!exists) {
      items.value.push(product)
      return true
    }
    return false
  }

  function removeFromWishlist(productId) {
    const index = items.value.findIndex(item => item.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }

  function isInWishlist(productId) {
    return items.value.some(item => item.id === productId)
  }

  return {
    items,
    itemCount,
    addToWishlist,
    removeFromWishlist,
    isInWishlist
  }
})
