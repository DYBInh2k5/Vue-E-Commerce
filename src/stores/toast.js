import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useToastStore = defineStore('toast', () => {
  const visible = ref(false)
  const message = ref('')
  const type = ref('success')
  let timeoutId = null

  function show(msg, toastType = 'success', duration = 3000) {
    if (timeoutId) {
      clearTimeout(timeoutId)
    }

    message.value = msg
    type.value = toastType
    visible.value = true

    timeoutId = setTimeout(() => {
      visible.value = false
    }, duration)
  }

  function success(msg) {
    show(msg, 'success')
  }

  function error(msg) {
    show(msg, 'error')
  }

  function info(msg) {
    show(msg, 'info')
  }

  return {
    visible,
    message,
    type,
    show,
    success,
    error,
    info
  }
})
