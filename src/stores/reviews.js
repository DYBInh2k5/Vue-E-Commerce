import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useReviewsStore = defineStore('reviews', () => {
  const reviews = ref({
    1: [
      { id: 1, user: 'Nguyễn Văn A', rating: 5, comment: 'Sản phẩm tuyệt vời!', date: '15/01/2026' },
      { id: 2, user: 'Trần Thị B', rating: 4, comment: 'Chất lượng tốt, giao hàng nhanh', date: '14/01/2026' }
    ],
    2: [
      { id: 3, user: 'Lê Văn C', rating: 5, comment: 'Rất hài lòng với sản phẩm', date: '13/01/2026' }
    ]
  })

  function getReviewsByProductId(productId) {
    return reviews.value[productId] || []
  }

  function addReview(productId, review) {
    if (!reviews.value[productId]) {
      reviews.value[productId] = []
    }
    reviews.value[productId].unshift({
      id: Date.now(),
      ...review,
      date: new Date().toLocaleDateString('vi-VN')
    })
  }

  function getAverageRating(productId) {
    const productReviews = reviews.value[productId]
    if (!productReviews || productReviews.length === 0) return 0
    const sum = productReviews.reduce((acc, review) => acc + review.rating, 0)
    return (sum / productReviews.length).toFixed(1)
  }

  return {
    reviews,
    getReviewsByProductId,
    addReview,
    getAverageRating
  }
})
