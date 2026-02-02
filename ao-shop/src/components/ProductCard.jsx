import { Link } from 'react-router-dom'

// รับ props (id, name, price, img1, img2) มาจากข้างนอก
export default function ProductCard({ id, name, price, img1, img2 }) {
  return (
    <div>
      {/* Link ไปยังหน้ารายละเอียดสินค้า (ซึ่งเราจะสร้างในอนาคต) */}
      <Link to={`/product/${id}`}>
        <div className="relative w-52 md:w-64 overflow-hidden group">
          <img 
            src={`/picture/${img1}`} 
            className="w-full transition-opacity duration-300 group-hover:opacity-0" 
          />
          <img 
            src={`/picture/${img2}`} 
            className="w-full absolute top-0 left-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" 
          />
        </div>
        <div className="hover:text-gray-500">
          <p>{name}</p>
          {/* จัดรูปแบบราคาให้มีจุลภาค */}
          <p>฿ {price.toLocaleString()}</p>
        </div>
      </Link>
    </div>
  )
}