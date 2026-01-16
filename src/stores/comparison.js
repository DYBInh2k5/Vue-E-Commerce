import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useComparisonStore = defineStore('comparison', () => {
  const items = ref([])
  const maxItems = 3

  const itemCount = computed(() => items.value.length)
  const canAddMore = computed(() => items.value.length < maxItems)

  function addToComparison(product) {
    if (items.value.length >= maxItems) {
      return { success: false, message: `Chỉ có thể so sánh tối đa ${maxItems} sản phẩm` }
    }
    
    const exists = items.value.find(item => item.id === product.id)
    if (exists) {
      return { success: false, message: 'Sản phẩm đã có trong danh sách so sánh' }
    }

    items.value.push(product)
    return { success: true }
  }

  function removeFromComparison(productId) {
    const index = items.value.findIndex(item => item.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }

  function isInComparison(productId) {
    return items.value.some(item => item.id === productId)
  }

  function clearComparison() {
    items.value = []
  }

  return {
    items,
    itemCount,
    canAddMore,
    maxItems,
    addToComparison,
    removeFromComparison,
    isInComparison,
    clearComparison
  }
})
