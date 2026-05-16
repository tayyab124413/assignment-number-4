import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Footer from '../../components/Footer/page'
import Header from '../../components/Header/page'

export default function About() {
  const navigate = useNavigate()

  const pillars = [
    {
      icon: '🎯', title: 'Our Mission',
      text: "To provide an inspiring environment where individuals from all walks of life can appreciate, learn about, and connect through the power of fine art."
    },
    {
      icon: '📜', title: 'Our History',
      text: "Founded in 2026, we've curated a global collection of classical and modern masterpieces, partnering with over 48 artists across 22 countries."
    },
    {
      icon: '🔭', title: 'Our Vision',
      text: "To become a global hub of cultural expression and modern inspiration for future generations of artists, collectors, and art enthusiasts worldwide."
    },
  ]

  const team = [
    { img: '/images/image1.png', name: 'Alexandra Mills', role: 'Chief Curator', bio: '15 years of experience curating international exhibitions and discovering emerging talent.' },
    { img: '/images/image2.png', name: 'Marcus Reyes', role: 'Gallery Director', bio: 'Oversees operations and builds partnerships with museums and galleries worldwide.' },
    { img: '/images/exhibit_hall.png', name: 'Priya Nair', role: 'Creative Director', bio: 'Responsible for the aesthetic identity and spatial design of all our exhibitions.' },
  ]

  return (
    <>
      <Navbar />
      <div className="flex-1 px-6 py-12 max-w-6xl mx-auto w-full fade-in">
        <Header
          badge="✦ Our Story"
          title="About Our"
          titleAccent="Exhibition"
          subtitle="Preserving history, fostering creativity, and building an inclusive artistic community since 2026."
        />

        <h2 className="inline-block text-2xl font-bold text-gray-900 pb-3 border-b-[3px] border-[#d4af37] mb-0">
          Who We Are
        </h2>
        <div className="flex flex-wrap justify-center gap-7 my-9 fade-in-2">
          {pillars.map(item => (
            <div
              key={item.title}
              className="flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden w-[300px] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:border-[#d4af37]"
            >
              <div className="pt-8 pb-2 px-6 text-5xl text-center">{item.icon}</div>
              <h3 className="text-center px-4 text-xl font-semibold text-gray-900">{item.title}</h3>
              <p className="px-4 pb-6 pt-2 text-sm text-gray-500 text-center leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        <hr className="border-none border-t border-gray-200 my-10" />

        <h2 className="inline-block text-2xl font-bold text-gray-900 pb-3 border-b-[3px] border-[#d4af37] mb-0 fade-in-3">
          The Team Behind the Art
        </h2>
        <div className="flex flex-wrap justify-center gap-7 my-9">
          {team.map((member, i) => (
            <div
              key={member.name}
              className={`flex flex-col bg-white border border-gray-200 rounded-xl overflow-hidden w-[300px] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:border-[#d4af37] fade-in-${i + 1}`}
            >
              <img src={member.img} alt={member.name} className="w-full h-[210px] object-cover block" />
              <h3 className="px-4 pt-4 m-0 text-xl font-semibold text-gray-900">{member.name}</h3>
              <p className="px-4 py-1 m-0 text-sm">
                <strong className="text-[#d4af37]">{member.role}</strong>
              </p>
              <p className="px-4 pb-4 m-0 text-sm text-gray-500 leading-relaxed">{member.bio}</p>
              <a
                onClick={() => navigate('/contact')}
                className="flex justify-center px-4 py-3.5 no-underline text-[#1a1a2e] font-semibold border-t border-gray-100 text-sm cursor-pointer transition-all duration-300 hover:bg-[#1a1a2e] hover:text-white"
              >
                Get in Touch →
              </a>
            </div>
          ))}
        </div>

        <div className="text-center mt-5 flex items-center justify-center gap-3 flex-wrap">
          <button
            onClick={() => navigate('/contact')}
            className="px-8 py-3.5 text-lg font-bold rounded-xl bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer transition-all duration-300 hover:bg-[#c49b2a] hover:-translate-y-0.5 hover:shadow-xl"
          >
            ✉️ Contact Us
          </button>
          <button
            onClick={() => navigate('/gallery')}
            className="px-8 py-3.5 text-lg font-semibold rounded-xl bg-transparent border-2 border-[#1a1a2e] text-[#1a1a2e] cursor-pointer transition-all duration-300 hover:bg-[#1a1a2e] hover:text-white hover:-translate-y-0.5"
          >
            🖼️ View Gallery
          </button>
        </div>
      </div>
      <Footer />
    </>
  )
}
