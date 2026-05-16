import { useState } from 'react'
import type { FormEvent } from 'react'
import Navbar from '../../components/Navbar/page'
import Footer from '../../components/Footer/page'
import Header from '../../components/Header/page'
import { useToast } from '../../context/ToastContext'

export default function Contact() {
  const { showToast } = useToast()
  const [form, setForm] = useState({ name: '', email: '', subject: 'general', message: '' })

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    showToast("✓ Message sent! We'll respond within 24 hours.", 5000)
    setForm({ name: '', email: '', subject: 'general', message: '' })
  }

  const infoCards = [
    { icon: '📍', title: 'Our Location', lines: ['123 Gallery Lane, Art City, AC 45678'] },
    { icon: '✉️', title: 'Email Us', lines: ['info@myartexhibition.com', 'support@myartexhibition.com'] },
    { icon: '📞', title: 'Call Us', lines: ['+1 234 567 8900', 'Mon–Sat, 9am – 6pm'] },
    { icon: '🕐', title: 'Gallery Hours', lines: ['Mon – Fri: 10am – 8pm', 'Sat – Sun: 11am – 6pm'] },
  ]

  const inputClass =
    "w-full px-4 py-3 border-[1.5px] border-gray-200 rounded-md bg-gray-50 text-gray-900 text-base outline-none transition-all duration-300 focus:border-[#d4af37] focus:shadow-[0_0_0_3px_rgba(212,175,55,0.15)] focus:bg-white box-border"

  return (
    <>
      <Navbar />
      <div className="flex-1 px-6 py-12 max-w-6xl mx-auto w-full fade-in">
        <Header
          badge="✦ Get In Touch"
          title="Contact"
          titleAccent="Us"
          subtitle="We'd love to hear from you. Questions, feedback, or want to feature your art – reach out!"
        />

        <div className="flex gap-8 flex-wrap items-start">
          {/* Contact Form */}
          <div className="flex-[2] max-w-[600px] bg-white border border-gray-200 rounded-[20px] shadow-xl p-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Send a Message</h2>
            <p className="text-gray-500 mb-7">Fill in the form and we'll get back to you within 24 hours.</p>

            <form id="contact-form" onSubmit={handleSubmit}>
              <div className="flex flex-col mb-5">
                <label htmlFor="contact-name" className="font-medium text-gray-900 text-sm mb-1.5">Full Name</label>
                <input
                  type="text" id="contact-name" placeholder="Your Name" required
                  value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col mb-5">
                <label htmlFor="contact-email" className="font-medium text-gray-900 text-sm mb-1.5">Email Address</label>
                <input
                  type="email" id="contact-email" placeholder="name@example.com" required
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col mb-5">
                <label htmlFor="contact-subject" className="font-medium text-gray-900 text-sm mb-1.5">Subject</label>
                <select
                  id="contact-subject"
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  className={`${inputClass} cursor-pointer appearance-none`}
                >
                  <option value="general">General Inquiry</option>
                  <option value="buy">Purchase / Acquire Artwork</option>
                  <option value="artist">Become a Featured Artist</option>
                  <option value="visit">Plan a Visit</option>
                  <option value="feedback">Feedback &amp; Suggestions</option>
                  <option value="press">Press &amp; Media</option>
                </select>
              </div>

              <div className="flex flex-col mb-5">
                <label htmlFor="contact-message" className="font-medium text-gray-900 text-sm mb-1.5">Message</label>
                <textarea
                  id="contact-message" placeholder="Type your message here…" required
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  className={`${inputClass} resize-y min-h-[120px]`}
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-3.5 text-lg font-bold rounded-xl bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer transition-all duration-300 hover:bg-[#c49b2a] hover:-translate-y-0.5 hover:shadow-xl"
              >
                Send Message ✉️
              </button>
            </form>
          </div>

          {/* Info Cards */}
          <div className="flex-1 min-w-[240px] flex flex-col gap-4">
            {infoCards.map(card => (
              <div
                key={card.title}
                className="bg-white border border-gray-200 border-l-4 border-l-[#d4af37] rounded-xl px-7 py-6 flex flex-col gap-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="text-[1.8rem]">{card.icon}</div>
                <h3 className="m-0 text-lg font-semibold text-gray-900">{card.title}</h3>
                {card.lines.map(line => (
                  <p key={line} className="m-0 text-sm text-gray-500">{line}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
