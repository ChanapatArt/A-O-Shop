import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AdminPage from './pages/AdminPage' // 1. Import Admin
import EditProductPage from './pages/EditProductPage' // 2. Import Edit

// (ตัวอย่างหน้าอื่นๆ)
function ShopPage() {
  return <div className="container mx-auto p-4"><h1>หน้า Shop</h1></div>
}
function AboutPage() {
  return <div className="container mx-auto p-4"><h1>หน้า About</h1></div>
}
function ContactPage() {
  return <div className="container mx-auto p-4"><h1>หน้า Contact</h1></div>
}

function App() {
  return (
    <div className="bg-white text-black flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/edit/:id" element={<EditProductPage />} />

        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App