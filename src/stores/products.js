import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useProductsStore = defineStore('products', () => {
  const products = ref([
    {
      id: 1,
      name: 'Laptop Dell XPS 13',
      price: 25000000,
      image: 'https://via.placeholder.com/300x200/3498db/ffffff?text=Laptop',
      description: 'Laptop cao cấp, hiệu năng mạnh mẽ, thiết kế sang trọng',
      category: 'Laptop'
    },
    {
      id: 2,
      name: 'iPhone 15 Pro',
      price: 30000000,
      image: 'https://via.placeholder.com/300x200/e74c3c/ffffff?text=iPhone',
      description: 'Điện thoại thông minh mới nhất từ Apple',
      category: 'Điện thoại'
    },
    {
      id: 3,
      name: 'Samsung Galaxy S24',
      price: 22000000,
      image: 'https://via.placeholder.com/300x200/9b59b6/ffffff?text=Samsung',
      description: 'Flagship Android với camera xuất sắc',
      category: 'Điện thoại'
    },
    {
      id: 4,
      name: 'iPad Pro 12.9"',
      price: 28000000,
      image: 'https://via.placeholder.com/300x200/f39c12/ffffff?text=iPad',
      description: 'Máy tính bảng chuyên nghiệp cho sáng tạo',
      category: 'Tablet'
    },
    {
      id: 5,
      name: 'MacBook Pro 14"',
      price: 45000000,
      image: 'https://via.placeholder.com/300x200/1abc9c/ffffff?text=MacBook',
      description: 'Laptop Apple với chip M3 mạnh mẽ',
      category: 'Laptop'
    },
    {
      id: 6,
      name: 'AirPods Pro',
      price: 6000000,
      image: 'https://via.placeholder.com/300x200/34495e/ffffff?text=AirPods',
      description: 'Tai nghe không dây chống ồn chủ động',
      category: 'Phụ kiện'
    }
  ])

  function getProductById(id) {
    return products.value.find(p => p.id === parseInt(id))
  }

  function addProduct(product) {
    const newProduct = {
      ...product,
      id: Date.now()
    }
    products.value.push(newProduct)
  }

  function updateProduct(id, updatedProduct) {
    const index = products.value.findIndex(p => p.id === id)
    if (index > -1) {
      products.value[index] = { ...products.value[index], ...updatedProduct }
    }
  }

  function deleteProduct(id) {
    const index = products.value.findIndex(p => p.id === id)
    if (index > -1) {
      products.value.splice(index, 1)
    }
  }

  return {
    products,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct
  }
})
