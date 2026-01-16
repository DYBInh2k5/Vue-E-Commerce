import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCouponsStore = defineStore('coupons', () => {
  const coupons = ref([
    { code: 'WELCOME10', discount: 10, type: 'percent', description: 'Giảm 10% cho đơn hàng đầu tiên' },
    { code: 'SAVE50K', discount: 50000, type: 'fixed', description: 'Giảm 50.000đ cho đơn từ 500.000đ' },
    { code: 'FREESHIP', discount: 30000, type: 'shipping', description: 'Miễn phí vận chuyển' },
    { code: 'VIP20', discount: 20, type: 'percent', description: 'Giảm 20% cho thành viên VIP' }
  ])

  const appliedCoupon = ref(null)

  function validateCoupon(code) {
    const coupon = coupons.value.find(c => c.code.toLowerCase() === code.toLowerCase())
    return coupon || null
  }

  function applyCoupon(code) {
    const coupon = validateCoupon(code)
    if (coupon) {
      appliedCoupon.value = coupon
      return { success: true, coupon }
    }
    return { success: false, message: 'Mã giảm giá không hợp lệ' }
  }

  function removeCoupon() {
    appliedCoupon.value = null
  }

  function calculateDiscount(subtotal) {
    if (!appliedCoupon.value) return 0

    if (appliedCoupon.value.type === 'percent') {
      return Math.floor(subtotal * appliedCoupon.value.discount / 100)
    } else if (appliedCoupon.value.type === 'fixed') {
      return appliedCoupon.value.discount
    } else if (appliedCoupon.value.type === 'shipping') {
      return appliedCoupon.value.discount
    }
    return 0
  }

  return {
    coupons,
    appliedCoupon,
    validateCoupon,
    applyCoupon,
    removeCoupon,
    calculateDiscount
  }
})
