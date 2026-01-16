# 🛒 Vue E-Commerce - Dự án học Vue.js

![Vue.js](https://img.shields.io/badge/Vue.js-3.4-4FC08D?style=flat&logo=vue.js)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=flat&logo=vite)
![Pinia](https://img.shields.io/badge/Pinia-2.1-FFD859?style=flat)

Dự án e-commerce đầy đủ tính năng được xây dựng bằng Vue 3, Vite, Vue Router và Pinia. Dự án này phù hợp cho việc học Vue.js từ cơ bản đến nâng cao.

## ✨ Tính năng

### 🛍️ Shopping Features
- ✅ Trang chủ với sản phẩm nổi bật
- ✅ Danh sách sản phẩm với tìm kiếm & lọc
- ✅ Chi tiết sản phẩm với đánh giá
- ✅ Giỏ hàng với quản lý số lượng
- ✅ Thanh toán với form đầy đủ
- ✅ Lịch sử đơn hàng

### 🎯 Advanced Features
- ✅ **Wishlist** - Danh sách yêu thích
- ✅ **Product Comparison** - So sánh tối đa 3 sản phẩm
- ✅ **Reviews & Ratings** - Đánh giá 5 sao
- ✅ **Coupon System** - Mã giảm giá
- ✅ **Dark Mode** - Chế độ tối
- ✅ **Admin Dashboard** - Quản lý sản phẩm
- ✅ **Toast Notifications** - Thông báo đẹp
- ✅ **Authentication** - Đăng nhập/Đăng ký

### 🎨 UI/UX
- ✅ Responsive design
- ✅ Smooth animations
- ✅ Modern interface
- ✅ Badge notifications

## 🚀 Cài đặt

```bash
# Clone repository
git clone <your-repo-url>
cd vue-ecommerce

# Cài đặt dependencies
npm install

# Chạy development server
npm run dev

# Build cho production
npm run build

# Preview production build
npm run preview
```

## 📂 Cấu trúc dự án

```
vue-ecommerce/
├── src/
│   ├── components/         # Reusable components
│   │   └── Toast.vue
│   ├── views/             # Page components
│   │   ├── Home.vue
│   │   ├── Products.vue
│   │   ├── ProductDetail.vue
│   │   ├── Cart.vue
│   │   ├── Checkout.vue
│   │   ├── Orders.vue
│   │   ├── Wishlist.vue
│   │   ├── Comparison.vue
│   │   ├── Login.vue
│   │   └── Admin.vue
│   ├── stores/            # Pinia stores
│   │   ├── products.js
│   │   ├── cart.js
│   │   ├── auth.js
│   │   ├── orders.js
│   │   ├── wishlist.js
│   │   ├── comparison.js
│   │   ├── reviews.js
│   │   ├── coupons.js
│   │   ├── toast.js
│   │   └── theme.js
│   ├── router/            # Vue Router
│   │   └── index.js
│   ├── App.vue            # Root component
│   ├── main.js            # Entry point
│   └── style.css          # Global styles
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 🛠️ Công nghệ sử dụng

- **Vue 3** - Progressive JavaScript Framework
- **Vite** - Next Generation Frontend Tooling
- **Vue Router** - Official Router for Vue.js
- **Pinia** - Intuitive State Management
- **Composition API** - Vue 3 API style

## 🎓 Học Vue.js qua dự án này

### Concepts được cover:

1. **Components & Props** - Tạo và sử dụng components
2. **Reactivity System** - ref, reactive, computed
3. **Vue Router** - Routing và navigation
4. **Pinia State Management** - Quản lý state toàn cục
5. **Composables** - Tái sử dụng logic
6. **Event Handling** - Xử lý sự kiện
7. **Form Handling** - Xử lý form và validation
8. **Conditional Rendering** - v-if, v-show, v-for
9. **Lifecycle Hooks** - Component lifecycle
10. **CSS & Styling** - Scoped styles, dynamic classes

## 🎁 Mã giảm giá có sẵn

Thử các mã này tại trang checkout:

- **WELCOME10** - Giảm 10% cho đơn hàng
- **SAVE50K** - Giảm 50.000đ cho đơn từ 500.000đ
- **FREESHIP** - Miễn phí vận chuyển
- **VIP20** - Giảm 20% cho thành viên VIP

## 📱 Screenshots

### Trang chủ
- Hiển thị sản phẩm nổi bật
- Navigation đầy đủ
- Dark mode toggle

### Trang sản phẩm
- Tìm kiếm real-time
- Lọc theo danh mục
- Sắp xếp theo giá/tên
- Nút so sánh sản phẩm

### Chi tiết sản phẩm
- Thông tin chi tiết
- Đánh giá & reviews
- Thêm vào wishlist
- Rating trung bình

### Giỏ hàng & Checkout
- Quản lý số lượng
- Áp dụng mã giảm giá
- Form thông tin giao hàng
- Chọn phương thức thanh toán

### Admin Dashboard
- Thống kê tổng quan
- Quản lý sản phẩm (CRUD)
- Xem đơn hàng
- Quản lý đánh giá

## 🔧 Tính năng có thể mở rộng

- [ ] Tích hợp API backend thực (REST/GraphQL)
- [ ] JWT Authentication
- [ ] Payment Gateway (Stripe, PayPal)
- [ ] Email notifications
- [ ] Product variants (size, color)
- [ ] Inventory management
- [ ] Multi-language support (i18n)
- [ ] SEO optimization
- [ ] Progressive Web App (PWA)
- [ ] Real-time chat support
- [ ] Analytics dashboard
- [ ] Export orders to CSV/PDF

## 📝 License

MIT License - feel free to use this project for learning!

## 🤝 Contributing

Contributions, issues and feature requests are welcome!

## 👨‍💻 Author

Dự án học tập Vue.js

---

⭐ Nếu dự án này hữu ích, hãy cho một star nhé!
