import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrdersStore = defineStore('orders', () => {
  const orders = ref([])

  function addOrder(items, total) {
    const order = {
      id: Date.now(),
      date: new Date().toLocaleDateString('vi-VN'),
      items: [...items],
      total: total,
      status: 'Đang xử lý'
    }
    orders.value.unshift(order)
  }

  return {
    orders,
    addOrder
  }
})
