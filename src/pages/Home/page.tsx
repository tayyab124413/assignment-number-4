import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Footer from '../../components/Footer/page'
import Header from '../../components/Header/page'

export default function Home() {
  const navigate = useNavigate()

  const quickLinks = [
    { icon: '🔑', label: 'Login', path: '/login' },
    { icon: '✨', label: 'Register', path: '/signup' },
    { icon: 'ℹ️', label: 'About Us', path: '/about' },
    { icon: '✉️', label: 'Contact', path: '/contact' },
    { icon: '🖼️', label: 'Art Gallery', path: '/gallery' },
    { icon: '🎨', label: 'Artists', path: '/artists' },
    { icon: '📊', label: 'Dashboard', path: '/dashboard' },
    { icon: '🛒', label: 'My Cart', path: '/cart' },
    { icon: '⭐', label: 'Reviews', path: '/reviews' },
    { icon: '👤', label: 'My Profile', path: '/profile' },
  ]

  return (
    <>
      <Navbar />
      <div className="flex-1 px-6 py-12 max-w-6xl mx-auto w-full fade-in">
        <Header
          badge="✦ Our Gallery is Open"
          title="Welcome to Our"
          titleAccent="Gallery"
          subtitle="Experience the finest collections of timeless art pieces curated from across the globe. Every artwork tells a story."
        >
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              onClick={() => navigate('/gallery')}
              className="px-8 py-3.5 text-lg font-bold rounded-xl bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer transition-all duration-300 hover:bg-[#c49b2a] hover:-translate-y-0.5 hover:shadow-xl"
            >
              Browse Gallery
            </button>
            <button
              onClick={() => navigate('/artists')}
              className="px-8 py-3.5 text-lg font-semibold rounded-xl bg-white/12 border border-white/30 text-white cursor-pointer transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5"
            >
              Meet Artists
            </button>
          </div>
        </Header>

        {/* Quick Nav Title */}
        <div className="text-center mb-5">
          <h2 className="inline-block text-2xl font-bold text-gray-900 pb-3 border-b-[3px] border-[#d4af37]">
            Quick Navigation
          </h2>
        </div>

        {/* Quick Links Grid */}
        <div className="flex flex-wrap gap-4 mb-4 fade-in-2">
          {quickLinks.map(link => (
            <button
              key={link.path}
              onClick={() => navigate(link.path)}
              className="flex-1 min-w-[140px] bg-white border border-gray-200 rounded-xl px-4 py-6 flex flex-col items-center gap-3 text-gray-900 font-semibold text-sm cursor-pointer shadow-sm transition-all duration-300 hover:bg-[#1a1a2e] hover:text-white hover:-translate-y-1 hover:shadow-lg hover:border-transparent"
            >
              <div className="text-3xl w-14 h-14 bg-[rgba(212,175,55,0.12)] rounded-lg flex items-center justify-center transition-all duration-300">
                {link.icon}
              </div>
              {link.label}
            </button>
          ))}
        </div>

        {/* Divider */}
        <hr className="border-none border-t border-gray-200 my-10" />

        {/* Featured Cards */}
        <h2 className="inline-block text-2xl font-bold text-gray-900 pb-3 border-b-[3px] border-[#d4af37] mb-0">
          Featured Highlights
        </h2>
        <div className="flex flex-wrap justify-center gap-7 my-9 fade-in-3">
          {[
            { img: '/images/image1.png', alt: 'Abstract Art', title: 'Abstract Thoughts', desc: 'Dive into the colorful world of modern abstraction and color theory.' },
            { img: '/images/image2.png', alt: 'Classic Portrait', title: 'Classic Masterpieces', desc: 'Historical portraits and paintings preserved with exceptional care.' },
            { img: '/images/exhibit_hall.png', alt: 'Exhibition Hall', title: 'Grand Hall', desc: 'A tour of our main exhibition hall with stunning art installations.' },
          ].map(card => (
            <div
              key={card.title}
              className="flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden w-[300px] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:border-[#d4af37]"
            >
              <img src={card.img} alt={card.alt} className="w-full h-[210px] object-cover block" />
              <h3 className="px-4.5 pt-4.5 m-0 text-xl font-semibold text-gray-900">{card.title}</h3>
              <p className="px-4.5 py-2 pb-4.5 m-0 text-sm text-gray-500 leading-relaxed">{card.desc}</p>
              <a
                onClick={() => navigate('/gallery')}
                className="flex justify-center px-4.5 py-3.5 no-underline text-[#1a1a2e] font-semibold mt-auto border-t border-gray-100 text-sm tracking-wide cursor-pointer transition-all duration-300 hover:bg-[#1a1a2e] hover:text-white"
              >
                View Collection →
              </a>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}
