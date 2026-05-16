import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Footer from '../../components/Footer/page'
import Header from '../../components/Header/page'

const artists = [
  { img: '/images/image1.png', name: 'Jane Doe', style: 'Abstract & Fluid Art', bio: 'Specializes in abstract fluid art and advanced color theory. Her works explore emotion through vivid compositions.' },
  { img: '/images/image2.png', name: 'John Smith', style: 'Classic Realism', bio: 'A master of classic renaissance portraiture, capturing the human form with extraordinary precision and depth.' },
  { img: '/images/exhibit_hall.png', name: 'Alan Wake', style: 'Modern Sculpture', bio: 'A modern sculptor defining space and form through innovative three-dimensional works in bronze and steel.' },
  { img: '/images/image1.png', name: 'Maria Chen', style: 'Impressionism', bio: 'A contemporary impressionist whose landscapes and seascapes transport viewers to serene, timeless places.' },
  { img: '/images/image2.png', name: 'Leo Fontaine', style: 'Surrealism', bio: "Blending surrealism with photorealism, Leo's work challenges perception and invites deep contemplation." },
  { img: '/images/exhibit_hall.png', name: 'Sophia R.', style: 'Installation Art', bio: 'An installation artist who transforms everyday objects into profound statements on modern society.' },
]

const stats = [
  { icon: '🎨', label: 'Registered Artists', target: 48 },
  { icon: '🌍', label: 'Countries', target: 22 },
  { icon: '🏅', label: 'Awards Won', target: 34 },
  { icon: '🖼️', label: 'Total Works', target: 240 },
]

export default function Artists() {
  const navigate = useNavigate()
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        const el = entry.target as HTMLSpanElement
        const target = parseInt(el.getAttribute('data-target') || '0')
        let cur = 0
        const inc = target / 60
        const timer = setInterval(() => {
          cur += inc
          if (cur >= target) { cur = target; clearInterval(timer) }
          el.textContent = Math.floor(cur).toLocaleString()
        }, 25)
        observer.unobserve(el)
      })
    }, { threshold: 0.3 })

    counterRefs.current.forEach(el => { if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <div className="flex-1 px-6 py-12 max-w-6xl mx-auto w-full fade-in">
        <Header
          badge="✦ The Creative Minds"
          title="Our"
          titleAccent="Featured Artists"
          subtitle="Meet the talented creators whose passion and vision have shaped some of the world's most breathtaking artworks."
        />

        <h2 className="inline-block text-2xl font-bold text-gray-900 pb-3 border-b-[3px] border-[#d4af37] mb-0">
          Artist Profiles
        </h2>

        {/* Artist Cards */}
        <div className="flex flex-wrap justify-center gap-7 my-9">
          {artists.map((artist, i) => (
            <div
              key={artist.name}
              className={`flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden w-[300px] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:border-[#d4af37] fade-in-${(i % 3) + 1}`}
            >
              <img src={artist.img} alt={artist.name} className="w-full h-[210px] object-cover block" />
              <h3 className="px-4 pt-4 m-0 text-xl font-semibold text-gray-900">{artist.name}</h3>
              <p className="px-4 py-1 m-0 text-sm">
                <strong className="text-[#d4af37]">{artist.style}</strong>
              </p>
              <p className="px-4 pb-4 pt-1 m-0 text-sm text-gray-500 leading-relaxed">{artist.bio}</p>
              <a
                onClick={() => navigate('/contact')}
                className="flex justify-center px-4 py-3.5 no-underline text-[#1a1a2e] font-semibold border-t border-gray-100 text-sm cursor-pointer transition-all duration-300 hover:bg-[#1a1a2e] hover:text-white"
              >
                Enquire →
              </a>
            </div>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="flex flex-wrap gap-5 mt-5 mb-10 fade-in-3">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="flex-1 min-w-[180px] bg-white border border-gray-200 border-l-4 border-l-[#d4af37] rounded-xl px-7 py-6 flex items-center gap-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="text-[2.2rem] min-w-[48px] text-center">{stat.icon}</div>
              <div>
                <span className="block text-xs text-gray-400 uppercase tracking-widest font-semibold mb-1">
                  {stat.label}
                </span>
                <span
                  className="block text-[2rem] font-extrabold text-gray-900 leading-none"
                  ref={el => { counterRefs.current[i] = el }}
                  data-target={stat.target}
                >
                  0
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-5">
          <button
            onClick={() => navigate('/contact')}
            className="px-8 py-3.5 text-lg font-bold rounded-xl bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer transition-all duration-300 hover:bg-[#c49b2a] hover:-translate-y-0.5 hover:shadow-xl"
          >
            ✉️ Become a Featured Artist
          </button>
        </div>
      </div>
      <Footer />
    </>
  )
}
