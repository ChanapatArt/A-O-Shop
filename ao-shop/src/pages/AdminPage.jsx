import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { 
  fetchProducts, 
  addNewProduct, 
  deleteProduct 
} from '../features/productSlice'

export default function AdminPage() {
  const dispatch = useDispatch()
  const products = useSelector((state) => state.products.items)
  const productStatus = useSelector((state) => state.products.status)

  // --- State สำหรับฟอร์ม "เพิ่มสินค้า" (Create) ---
  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    description: '',
    img1: '',
    img2: '',
  })

  // ดึงข้อมูลสินค้าเมื่อเปิดหน้า
  useEffect(() => {
    if (productStatus === 'idle') {
      dispatch(fetchProducts())
    }
  }, [productStatus, dispatch])

  // จัดการการเปลี่ยนแปลงในฟอร์ม
  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // --- C (Create): เมื่อกดปุ่ม "เพิ่มสินค้า" ---
  const handleAddProduct = (e) => {
    e.preventDefault()
    // สั่ง dispatch "คำสั่งพิเศษ" addNewProduct
    dispatch(addNewProduct(formData))
    // ล้างฟอร์ม
    setFormData({ name: '', price: 0, description: '', img1: '', img2: '' })
  }

  // --- D (Delete): เมื่อกดปุ่ม "ลบ" ---
  const handleDeleteProduct = (id) => {
    if (window.confirm('คุณแน่ใจหรือไม่ว่าต้องการลบสินค้านี้?')) {
      // สั่ง dispatch "คำสั่งพิเศษ" deleteProduct
      dispatch(deleteProduct(id))
    }
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">หน้าจัดการสินค้า (Admin)</h1>

      {/* --- C (Create): ฟอร์มเพิ่มสินค้า --- */}
      <div className="bg-gray-100 p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-semibold mb-4">เพิ่มสินค้าใหม่</h2>
        <form onSubmit={handleAddProduct} className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">ชื่อสินค้า:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleFormChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">ราคา:</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleFormChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">คำอธิบาย:</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleFormChange}
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">URL รูปภาพ 1:</label>
            <input
              type="text"
              name="img1"
              value={formData.img1}
              onChange={handleFormChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">URL รูปภาพ 2 (Hover):</label>
            <input
              type="text"
              name="img2"
              value={formData.img2}
              onChange={handleFormChange}
              className="w-full p-2 border rounded"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            เพิ่มสินค้า
          </button>
        </form>
      </div>

      {/* --- R (Read) & D (Delete): รายการสินค้า --- */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4">รายการสินค้าทั้งหมด</h2>
        <div className="space-y-4">
          {productStatus === 'loading' && <p>Loading...</p>}
          {products.map((product) => (
            <div
              key={product._id}
              className="flex justify-between items-center p-4 border rounded-lg"
            >
              <div>
                <h3 className="text-lg font-semibold">{product.name}</h3>
                <p>฿{product.price.toLocaleString()}</p>
              </div>
              <div className="space-x-2">
                {/* --- U (Update): ปุ่ม Link ไปหน้าแก้ไข --- */}
                <Link
                  to={`/admin/edit/${product._id}`}
                  className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                >
                  แก้ไข
                </Link>
                <button
                  onClick={() => handleDeleteProduct(product._id)}
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                >
                  ลบ
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}