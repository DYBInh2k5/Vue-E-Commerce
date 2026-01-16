<template>
  <Transition name="toast">
    <div v-if="toastStore.visible" :class="['toast', toastStore.type]">
      <span class="icon">{{ getIcon() }}</span>
      <span class="message">{{ toastStore.message }}</span>
    </div>
  </Transition>
</template>

<script setup>
import { useToastStore } from '../stores/toast'

const toastStore = useToastStore()

function getIcon() {
  switch (toastStore.type) {
    case 'success': return '✓'
    case 'error': return '✕'
    case 'info': return 'ℹ'
    default: return '✓'
  }
}
</script>

<style scoped>
.toast {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  color: white;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  z-index: 1000;
  min-width: 250px;
}

.toast.success {
  background: #42b983;
}

.toast.error {
  background: #e74c3c;
}

.toast.info {
  background: #3498db;
}

.icon {
  font-size: 1.5rem;
  font-weight: bold;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  transform: translateX(100%);
  opacity: 0;
}

.toast-leave-to {
  transform: translateY(-20px);
  opacity: 0;
}
</style>
