import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Footer from '../../components/Footer/page'
import Header from '../../components/Header/page'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../context/ToastContext'

type Category = 'all' | 'abstract' | 'classic' | 'sculpture' | 'landscape'

const artworks = [
  { id: 'art1', img: '/images/image1.png', name: 'Abstract Thoughts', artist: 'Jane Doe', year: 2024, category: 'abstract' as Category, price: 1200 },
  { id: 'art2', img: '/images/image2.png', name: 'Classic Realism Portrait', artist: 'John Smith', year: 1802, category: 'classic' as Category, price: 3500 },
  { id: 'art3', img: '/images/exhibit_hall.png', name: 'Modern Bronze Sculpture', artist: 'Alan Wake', year: 2019, category: 'sculpture' as Category, price: 5800 },
  { id: 'art4', img: '/images/exhibit_hall.png', name: 'Grand Hall Exhibition', artist: 'Maria Chen', year: 2023, category: 'landscape' as Category, price: 2100 },
  { id: 'art5', img: '/images/image1.png', name: 'Color Symphony', artist: 'Sophia R.', year: 2022, category: 'abstract' as Category, price: 900 },
  { id: 'art6', img: '/images/image2.png', name: 'Renaissance Echoes', artist: 'Leo Fontaine', year: 1920, category: 'classic' as Category, price: 4200 },
]

const filters: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Abstract', value: 'abstract' },
  { label: 'Classic', value: 'classic' },
  { label: 'Sculpture', value: 'sculpture' },
  { label: 'Landscape', value: 'landscape' },
]

export default function Gallery() {
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { showToast } = useToast()
  const [activeFilter, setActiveFilter] = useState<Category>('all')

  function handleAddToCart(art: typeof artworks[0]) {
    addToCart(art.id, art.name, art.price, art.img)
    showToast(`🛒 "${art.name}" added to cart!`)
  }

  const filtered = activeFilter === 'all' ? artworks : artworks.filter(a => a.category === activeFilter)

  return (
    <>
      <Navbar />
      <div className="flex-1 px-6 py-12 max-w-6xl mx-auto w-full fade-in">
        <Header
          badge="✦ Curated Collection"
          title="Our"
          titleAccent="Gallery"
          subtitle='Explore our finest selections of art — from classic masterpieces to contemporary works. Click "Add to Cart" to acquire a piece.'
        />

        {/* Toolbar */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-8">
          <h2 className="inline-block text-2xl font-bold text-gray-900 pb-3 border-b-[3px] border-[#d4af37]">
            All Artworks
          </h2>
          <div className="flex items-center gap-2.5 flex-wrap">
            {filters.map(f => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`px-4 py-1.5 text-sm rounded-md border-2 font-medium cursor-pointer transition-all duration-300
                  ${activeFilter === f.value
                    ? 'bg-[#d4af37] text-[#1a1a2e] border-[#d4af37] font-bold'
                    : 'bg-transparent text-[#1a1a2e] border-[#1a1a2e] hover:bg-[#1a1a2e] hover:text-white'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="flex flex-wrap justify-center gap-7 my-9" id="gallery-grid">
          {filtered.map((art, i) => (
            <div
              key={art.id}
              className={`flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden w-[300px] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:border-[#d4af37] fade-in-${(i % 3) + 1}`}
            >
              <img src={art.img} alt={art.name} className="w-full h-[210px] object-cover block" />
              <h3 className="px-4 pt-4 m-0 text-xl font-semibold text-gray-900">{art.name}</h3>
              <p className="px-4 py-2 m-0 text-sm text-gray-500">
                {art.artist} · {art.year} · {art.category.charAt(0).toUpperCase() + art.category.slice(1)}
              </p>
              <div className="px-4 pb-3.5 flex justify-between items-center">
                <strong className="text-[#d4af37] text-lg">${art.price.toLocaleString()}</strong>
                <button
                  onClick={() => handleAddToCart(art)}
                  className="px-3.5 py-1.5 text-sm rounded-md bg-[#d4af37] text-[#1a1a2e] font-bold border-none cursor-pointer transition-all duration-300 hover:bg-[#c49b2a] hover:-translate-y-0.5"
                >
                  🛒 Add to Cart
                </button>
              </div>
              <a
                href="#"
                onClick={e => e.preventDefault()}
                className="flex justify-center px-4 py-3.5 no-underline text-[#1a1a2e] font-semibold border-t border-gray-100 text-sm tracking-wide transition-all duration-300 hover:bg-[#1a1a2e] hover:text-white"
              >
                View Details →
              </a>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="text-center mt-5 flex items-center justify-center gap-3 flex-wrap">
          <button
            onClick={() => navigate('/cart')}
            className="px-8 py-3.5 text-lg font-bold rounded-xl bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer transition-all duration-300 hover:bg-[#c49b2a] hover:-translate-y-0.5 hover:shadow-xl"
          >
            🛒 View My Cart
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-8 py-3.5 text-lg font-semibold rounded-xl bg-transparent border-2 border-[#1a1a2e] text-[#1a1a2e] cursor-pointer transition-all duration-300 hover:bg-[#1a1a2e] hover:text-white hover:-translate-y-0.5"
          >
            📊 Manage Collection
          </button>
        </div>
      </div>
      <Footer />
    </>
  )
}
