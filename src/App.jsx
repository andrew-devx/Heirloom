import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import { CartProvider } from './context/CartContext';
import CartModal from './components/CartModal';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-[#fafafa]">
          <Navbar />
          <CartModal />

          <main className="flex-grow pt-20">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </CartProvider>
  )
}

export default App
