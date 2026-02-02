import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// URL ของ Back-end (Nest.js)
const API_URL = 'http://localhost:3000/products'

// --- R (Read): ดึงข้อมูลทั้งหมด ---
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const response = await axios.get(API_URL)
    return response.data
  }
)

// --- C (Create): สร้างสินค้าใหม่ ---
export const addNewProduct = createAsyncThunk(
  'products/addNewProduct',
  async (newProductData) => {
    // newProductData คือ object ที่มี name, price, img1 ฯลฯ
    const response = await axios.post(API_URL, newProductData)
    return response.data // return สินค้าที่เพิ่งสร้าง (พร้อม _id)
  }
)

// --- U (Update): อัปเดตสินค้า ---
export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, productData }) => {
    // ส่ง id และข้อมูลที่ต้องการอัปเดตไป
    const response = await axios.put(`${API_URL}/${id}`, productData)
    return response.data // return สินค้าที่อัปเดตแล้ว
  }
)

// --- D (Delete): ลบสินค้า ---
export const deleteProduct = createAsyncThunk(
  'products/deleteProduct',
  async (productId) => {
    await axios.delete(`${API_URL}/${productId}`)
    return productId // return ID ของสินค้าที่ถูกลบ
  }
)

// --- State เริ่มต้น ---
const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
}

export const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    // (เราไม่จำเป็นต้องใช้ reducers ปกติในเคสนี้)
  },
  // extraReducers จะจัดการกับ Thunks ทั้ง 4 ตัว (C, R, U, D)
  extraReducers: (builder) => {
    builder
      // R: Read (Fetch)
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      
      // C: Create (Add New)
      .addCase(addNewProduct.fulfilled, (state, action) => {
        // เพิ่มสินค้าใหม่เข้าไปใน state.items
        state.items.push(action.payload)
      })
      
      // U: Update
      .addCase(updateProduct.fulfilled, (state, action) => {
        // action.payload คือสินค้าที่อัปเดตแล้ว
        const updatedProduct = action.payload
        // หา index ของสินค้าเก่า
        const index = state.items.findIndex(p => p._id === updatedProduct._id)
        if (index !== -1) {
          // แทนที่สินค้าเก่าด้วยสินค้าใหม่
          state.items[index] = updatedProduct
        }
      })
      
      // D: Delete
      .addCase(deleteProduct.fulfilled, (state, action) => {
        // action.payload คือ ID ที่ส่งกลับมา
        const deletedProductId = action.payload
        // กรองสินค้าตัวที่ถูกลบออกจาก state.items
        state.items = state.items.filter(p => p._id !== deletedProductId)
      })
  },
})

export default productSlice.reducer