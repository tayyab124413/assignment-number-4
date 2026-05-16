import { useState } from 'react'
import type { FormEvent } from 'react'
import Navbar from '../../components/Navbar/page'
import Footer from '../../components/Footer/page'
import Header from '../../components/Header/page'
import { useToast } from '../../context/ToastContext'

interface Review {
  id: number
  name: string
  avatar: string
  rating: number
  date: string
  title: string
  body: string
  artwork: string
}

const initialReviews: Review[] = [
  {
    id: 1,
    name: 'Alice Johnson',
    avatar: '👩‍🎨',
    rating: 5,
    date: 'May 10, 2026',
    title: 'Absolutely breathtaking exhibition!',
    body: 'The Abstract Thoughts collection left me speechless. Every piece told its own story. The curation is impeccable and the gallery space itself adds to the experience.',
    artwork: 'Abstract Thoughts',
  },
  {
    id: 2,
    name: 'Marcus Reid',
    avatar: '🧑‍💼',
    rating: 5,
    date: 'May 8, 2026',
    title: 'World-class collection, world-class service',
    body: 'Visited for the Classic Masterpieces exhibit. John Smith\'s portraits are beyond stunning in person. The staff were knowledgeable and genuinely passionate about each piece.',
    artwork: 'Classic Realism Portrait',
  },
  {
    id: 3,
    name: 'Priya Sharma',
    avatar: '👩‍🔬',
    rating: 4,
    date: 'May 5, 2026',
    title: 'A wonderful experience overall',
    body: 'The sculpture wing is spectacular. Alan Wake\'s bronze work is truly innovative. Minor critique: the lighting in the landscape section could be improved. Still a must-visit!',
    artwork: 'Modern Bronze Sculpture',
  },
  {
    id: 4,
    name: 'David Kim',
    avatar: '🧑‍🎤',
    rating: 5,
    date: 'April 28, 2026',
    title: 'Bought a piece — zero regrets!',
    body: 'I purchased "Color Symphony" through the online cart. The artwork arrived perfectly packaged, with a certificate of authenticity. The whole process was seamless and professional.',
    artwork: 'Color Symphony',
  },
  {
    id: 5,
    name: 'Sophie Laurent',
    avatar: '👩‍🎤',
    rating: 4,
    date: 'April 22, 2026',
    title: 'Beautiful impressionist works',
    body: 'Maria Chen\'s impressionist landscapes are a dream. The gallery\'s digital experience complements the physical well. Booking was smooth. Slightly crowded on Saturday afternoons.',
    artwork: 'Grand Hall Exhibition',
  },
  {
    id: 6,
    name: 'Leo Fontaine',
    avatar: '🧑‍🎨',
    rating: 5,
    date: 'April 15, 2026',
    title: 'Surreal in the best possible way',
    body: 'Renaissance Echoes transported me to another era. The attention to detail in each piece is remarkable. I will be returning with my entire art class next semester.',
    artwork: 'Renaissance Echoes',
  },
]

function StarRating({ rating, size = 'md' }: { rating: number; size?: 'sm' | 'md' | 'lg' }) {
  const sz = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-sm' : 'text-lg'
  return (
    <div className={`flex gap-0.5 ${sz}`}>
      {[1, 2, 3, 4, 5].map(n => (
        <span key={n} className={n <= rating ? 'text-[#d4af37]' : 'text-gray-300'}>★</span>
      ))}
    </div>
  )
}

function InteractiveStars({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0)
  return (
    <div className="flex gap-1 text-2xl cursor-pointer">
      {[1, 2, 3, 4, 5].map(n => (
        <span
          key={n}
          onMouseEnter={() => setHovered(n)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(n)}
          className={`transition-all duration-150 ${n <= (hovered || value) ? 'text-[#d4af37]' : 'text-gray-300'} hover:scale-110`}
        >
          ★
        </span>
      ))}
    </div>
  )
}

export default function Reviews() {
  const { showToast } = useToast()
  const [reviews, setReviews] = useState<Review[]>(initialReviews)
  const [form, setForm] = useState({ name: '', rating: 5, title: '', artwork: '', body: '' })
  const [filterRating, setFilterRating] = useState<number>(0)

  const avgRating = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
  const ratingCounts = [5, 4, 3, 2, 1].map(n => ({
    star: n,
    count: reviews.filter(r => r.rating === n).length,
  }))

  const filtered = filterRating === 0 ? reviews : reviews.filter(r => r.rating === filterRating)

  const inputClass =
    'w-full px-4 py-3 border-[1.5px] border-gray-200 rounded-md bg-gray-50 text-gray-900 text-base outline-none transition-all duration-300 focus:border-[#d4af37] focus:shadow-[0_0_0_3px_rgba(212,175,55,0.15)] focus:bg-white box-border dark:bg-gray-800 dark:border-gray-600 dark:text-white dark:focus:bg-gray-700'

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.title.trim() || !form.body.trim()) {
      showToast('⚠ Please fill in all fields.')
      return
    }
    const newReview: Review = {
      id: reviews.length + 1,
      name: form.name,
      avatar: '🙂',
      rating: form.rating,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      title: form.title,
      body: form.body,
      artwork: form.artwork || 'General',
    }
    setReviews(prev => [newReview, ...prev])
    setForm({ name: '', rating: 5, title: '', artwork: '', body: '' })
    showToast('✓ Thank you! Your review has been posted.')
  }

  return (
    <>
      <Navbar />
      <div className="flex-1 px-6 py-12 max-w-6xl mx-auto w-full fade-in">
        <Header
          badge="✦ Community Voices"
          title="Visitor"
          titleAccent="Reviews"
          subtitle="Read what art lovers and collectors say about our exhibitions, artworks, and gallery experience."
        />

        {/* Rating Summary */}
        <div className="flex flex-wrap gap-6 mb-10 fade-in-2">
          {/* Overall Score */}
          <div className="flex-1 min-w-[220px] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-7 py-7 shadow-sm flex flex-col items-center justify-center gap-2 text-center">
            <span className="text-6xl font-extrabold text-gray-900 dark:text-white leading-none">
              {avgRating.toFixed(1)}
            </span>
            <StarRating rating={Math.round(avgRating)} size="lg" />
            <span className="text-sm text-gray-500 dark:text-gray-400">Based on {reviews.length} reviews</span>
          </div>

          {/* Rating Breakdown */}
          <div className="flex-[2] min-w-[260px] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-7 py-7 shadow-sm flex flex-col justify-center gap-2">
            {ratingCounts.map(({ star, count }) => (
              <div key={star} className="flex items-center gap-3">
                <button
                  onClick={() => setFilterRating(filterRating === star ? 0 : star)}
                  className={`flex items-center gap-1 text-sm font-semibold min-w-[60px] transition-all ${filterRating === star ? 'text-[#d4af37]' : 'text-gray-600 dark:text-gray-300 hover:text-[#d4af37]'}`}
                >
                  {star} <span className="text-[#d4af37]">★</span>
                </button>
                <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#d4af37] transition-all duration-500"
                    style={{ width: reviews.length ? `${(count / reviews.length) * 100}%` : '0%' }}
                  />
                </div>
                <span className="text-xs text-gray-400 dark:text-gray-500 min-w-[24px] text-right">{count}</span>
              </div>
            ))}
            {filterRating !== 0 && (
              <button
                onClick={() => setFilterRating(0)}
                className="text-xs text-[#d4af37] underline mt-1 text-left hover:text-[#c49b2a] transition-all"
              >
                ✕ Clear filter
              </button>
            )}
          </div>

          {/* Stats Cards */}
          {[
            { icon: '⭐', label: 'Avg. Rating', value: `${avgRating.toFixed(1)} / 5` },
            { icon: '💬', label: 'Total Reviews', value: String(reviews.length) },
            { icon: '👍', label: '5-Star Reviews', value: `${ratingCounts[0].count}` },
          ].map(s => (
            <div
              key={s.label}
              className="flex-1 min-w-[150px] bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 border-l-4 border-l-[#d4af37] rounded-xl px-5 py-6 flex flex-col gap-1 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-3xl">{s.icon}</span>
              <span className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest font-semibold">{s.label}</span>
              <span className="text-2xl font-extrabold text-gray-900 dark:text-white">{s.value}</span>
            </div>
          ))}
        </div>

        <hr className="border-none border-t border-gray-200 dark:border-gray-700 my-10" />

        {/* Two-column: Reviews + Form */}
        <div className="flex gap-8 items-start flex-wrap md:flex-nowrap fade-in-3">

          {/* Reviews List */}
          <div className="flex-[2] w-full">
            <h2 className="inline-block text-2xl font-bold text-gray-900 dark:text-white pb-3 border-b-[3px] border-[#d4af37] mb-6">
              {filterRating !== 0 ? `${filterRating}-Star Reviews (${filtered.length})` : `All Reviews (${reviews.length})`}
            </h2>
            <div className="flex flex-col gap-5">
              {filtered.map(review => (
                <div
                  key={review.id}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-7 py-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:border-[#d4af37]"
                >
                  <div className="flex items-start gap-4 mb-3">
                    <div className="w-11 h-11 rounded-full bg-[rgba(212,175,55,0.15)] flex items-center justify-center text-2xl flex-shrink-0">
                      {review.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between flex-wrap gap-2">
                        <span className="font-bold text-gray-900 dark:text-white">{review.name}</span>
                        <span className="text-xs text-gray-400 dark:text-gray-500">{review.date}</span>
                      </div>
                      <StarRating rating={review.rating} size="sm" />
                    </div>
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-1">{review.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-2">{review.body}</p>
                  <span className="inline-block bg-[rgba(212,175,55,0.12)] text-[#d4af37] text-xs font-semibold px-3 py-0.5 rounded-full">
                    🖼️ {review.artwork}
                  </span>
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="text-center py-10 text-gray-400 dark:text-gray-500">No reviews found for this rating.</p>
              )}
            </div>
          </div>

          {/* Write a Review */}
          <div className="flex-1 min-w-[300px]">
            <h2 className="inline-block text-2xl font-bold text-gray-900 dark:text-white pb-3 border-b-[3px] border-[#d4af37] mb-6">
              Write a Review
            </h2>
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-[20px] shadow-xl p-7">
              <form id="review-form" onSubmit={handleSubmit}>
                {/* Name */}
                <div className="flex flex-col mb-4">
                  <label htmlFor="review-name" className="font-medium text-gray-900 dark:text-white text-sm mb-1.5">Your Name</label>
                  <input
                    type="text" id="review-name" placeholder="e.g. John Doe" required
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                  />
                </div>

                {/* Artwork */}
                <div className="flex flex-col mb-4">
                  <label htmlFor="review-artwork" className="font-medium text-gray-900 dark:text-white text-sm mb-1.5">Artwork / Exhibition</label>
                  <input
                    type="text" id="review-artwork" placeholder="e.g. Abstract Thoughts"
                    value={form.artwork} onChange={e => setForm({ ...form, artwork: e.target.value })}
                    className={inputClass}
                  />
                </div>

                {/* Rating */}
                <div className="flex flex-col mb-4">
                  <label className="font-medium text-gray-900 dark:text-white text-sm mb-1.5">Your Rating</label>
                  <InteractiveStars value={form.rating} onChange={v => setForm({ ...form, rating: v })} />
                </div>

                {/* Title */}
                <div className="flex flex-col mb-4">
                  <label htmlFor="review-title" className="font-medium text-gray-900 dark:text-white text-sm mb-1.5">Review Title</label>
                  <input
                    type="text" id="review-title" placeholder="Summarise your experience" required
                    value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                    className={inputClass}
                  />
                </div>

                {/* Body */}
                <div className="flex flex-col mb-5">
                  <label htmlFor="review-body" className="font-medium text-gray-900 dark:text-white text-sm mb-1.5">Your Review</label>
                  <textarea
                    id="review-body" placeholder="Share your full experience…" required rows={4}
                    value={form.body} onChange={e => setForm({ ...form, body: e.target.value })}
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-3.5 text-lg font-bold rounded-xl bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer transition-all duration-300 hover:bg-[#c49b2a] hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Submit Review ⭐
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
