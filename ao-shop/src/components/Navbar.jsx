import { Search, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom' 

export default function Navbar() {
  return (
    <header className="bg-white text-black shadow-md sticky top-0 z-50">
      <div className="mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex">
          <Link to="/" className="font-extrabold text-lg md:text-xl px-4">A&O</Link>
        </div>
        <nav>
          <ul className="font-serif font-bold flex space-x-6 text-sm md:text-lg">
            <li className="hover:text-gray-500">
              <Link to="/">Shop</Link>
            </li>
            <li className="hover:text-gray-500">
              <Link to="/about">About</Link>
            </li>
            <li className="hover:text-gray-500">
              <Link to="/contact">Contact</Link>
            </li>
            
            {/* --- เพิ่ม Link นี้ --- */}
            <li className="hover:text-gray-500 text-blue-600">
              <Link to="/admin">Admin</Link>
            </li>

          </ul>
        </nav>
        <div>
          <ul className="font-serif font-bold flex space-x-6 items-center">
            <li><button><Search size={24} /></button></li>
            <li className="pr-3"><button><ShoppingBag size={24} /></button></li>
          </ul>
        </div>
      </div>
    </header>
  )
}