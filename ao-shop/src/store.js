import { configureStore } from '@reduxjs/toolkit'
// เราจะสร้าง productSlice ในขั้นตอนถัดไป
import productReducer from './features/productSlice'

export const store = configureStore({
  reducer: {
    // "products" คือชื่อของ state ที่เราจะใช้เรียก
    products: productReducer,
  },
})