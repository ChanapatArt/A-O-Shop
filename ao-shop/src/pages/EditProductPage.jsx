import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import { updateProduct } from '../features/productSlice'

export default function EditProductPage() {
  const { id } = useParams() // ดึง id จาก URL (เช่น /admin/edit/123)
  const dispatch = useDispatch()
  const navigate = useNavigate() // สำหรับ redirect กลับ

  // หาข้อมูลสินค้าชิ้นที่จะแก้ไขจาก Redux Store
  const product = useSelector((state) =>
    state.products.items.find((p) => p._id === id)
  )

  // State สำหรับฟอร์ม (Create)
  const [formData, setFormData] = useState({
    name: '',
    price: 0,
    description: '',
    img1: '',
    img2: '',
  })

  // เมื่อ product (จาก Redux) โหลดเสร็จ ให้ตั้งค่าเริ่มต้นให้ฟอร์ม
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: product.price,
        description: product.description || '',
        img1: product.img1,
        img2: product.img2 || '',
      })
    }
  }, [product])

  // จัดการการเปลี่ยนแปลงในฟอร์ม
  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // --- U (Update): เมื่อกดปุ่ม "บันทึก" ---
  const handleUpdateProduct = (e) => {
    e.preventDefault()
    // สั่ง dispatch "คำสั่งพิเศษ" updateProduct
    dispatch(updateProduct({ id: id, productData: formData }))
    // กลับไปหน้า Admin
    navigate('/admin')
  }

  if (!product) {
    return <p>กำลังโหลดข้อมูลสินค้า... (หรืออาจจะต้อง fetch ถ้าหน้านี้ถูก refresh)</p>
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">แก้ไขสินค้า: {product.name}</h1>

      <div className="bg-gray-100 p-6 rounded-lg shadow-md">
        <form onSubmit={handleUpdateProduct} className="space-y-4">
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
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            บันทึกการเปลี่ยนแปลง
          </button>
        </form>
      </div>
    </div>
  )
}