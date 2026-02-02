import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProducts } from '../features/productSlice' // 1. Import คำสั่ง
import ProductCard from '../components/ProductCard'

// --- ไม่ต้องใช้ Dummy Data แล้ว ---
// const popularProducts = [ ... ]; 

export default function HomePage() {
  // 2. เตรียม dispatch และ selector
  const dispatch = useDispatch()
  const products = useSelector((state) => state.products.items) // ดึงสินค้า
  const productStatus = useSelector((state) => state.products.status) // ดึงสถานะ
  const error = useSelector((state) => state.products.error)

  // 3. สั่งให้ดึงข้อมูล 1 ครั้ง เมื่อ Component โหลด
  useEffect(() => {
    if (productStatus === 'idle') {
      dispatch(fetchProducts())
    }
  }, [productStatus, dispatch])

  // 4. สร้างตัวแปรสำหรับแสดงผล
  let content

  if (productStatus === 'loading') {
    content = <p>Loading...</p>
  } else if (productStatus === 'succeeded') {
    content = products.map((product) => (
      <ProductCard
        // 5. ใช้ _id จาก MongoDB เป็น key
        key={product._id} 
        id={product._id} 
        name={product.name}
        price={product.price}
        img1={product.img1}
        img2={product.img2}
      />
    ))
  } else if (productStatus === 'failed') {
    content = <p>{error}</p>
  }

  return (
    <>
      {/* Section 1: Hero (เหมือนเดิม) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h1 className="text-4xl md:text-6xl font-bold mx-14 mt-16">New Arrivals</h1>
          <button className="box-border mt-4 p-2 bg-black text-white mx-20 hover:text-gray-500">
            Shop now
          </button>
        </div>
        <div className="bg-[#fff7e6] flex items-center justify-center">
          <img 
            src="/picture/Loose_Fit_Textured_resort_shirt-removebg-preview.png"
            className="w-96 -mt-16 object-contain" 
          />
        </div>
      </section>

      {/* Section 2: Popular Products */}
      <section>
        <h2 className="md:text-2xl font-bold md:mx-36 md:mt-16 md:mb-12 text-xl mt-10">Popular Products</h2>
        <div className="flex justify-center">
          <div className="grid grid-cols-2 md:flex md:flex-wrap gap-5 md:p-5 justify-center">

            {/* 6. แสดงผล content ที่เราเตรียมไว้ */}
            {content}

          </div>
        </div>
      </section>
    </>
  )
}