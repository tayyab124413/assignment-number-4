import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Footer from '../../components/Footer/page'
import { useToast } from '../../context/ToastContext'
import { useCart } from '../../context/CartContext'

const mockUser = {
  name: 'Alexandra Mills',
  email: 'alexandra@myartexhibition.com',
  role: 'Art Enthusiast',
  joined: 'January 2026',
  avatar: '👩‍🎨',
  bio: 'Passionate collector of modern abstract art. Regularly attending gallery events and building a personal collection of emerging artists.',
  location: 'Art City, AC',
  phone: '+1 234 567 8900',
}

const recentOrders = [
  { id: '#1001', artwork: 'Abstract Thoughts', amount: '$1,200', date: 'May 10, 2026', status: 'Delivered', statusColor: 'bg-green-100 text-green-800' },
  { id: '#1002', artwork: 'Color Symphony', amount: '$900', date: 'May 3, 2026', status: 'Processing', statusColor: 'bg-blue-100 text-blue-800' },
  { id: '#1003', artwork: 'Renaissance Echoes', amount: '$4,200', date: 'April 21, 2026', status: 'Delivered', statusColor: 'bg-green-100 text-green-800' },
]

const wishlist = [
  { id: 'art2', name: 'Classic Realism Portrait', artist: 'John Smith', price: 3500, img: '/images/image2.png' },
  { id: 'art3', name: 'Modern Bronze Sculpture', artist: 'Alan Wake', price: 5800, img: '/images/exhibit_hall.png' },
]

const inputCls =
  'w-full px-4 py-3 border-[1.5px] border-gray-200 rounded-md bg-gray-50 text-gray-900 text-base outline-none transition-all duration-300 focus:border-[#d4af37] focus:shadow-[0_0_0_3px_rgba(212,175,55,0.15)] focus:bg-white box-border dark:bg-gray-800 dark:border-gray-600 dark:text-white dark:focus:bg-gray-700'

export default function Profile() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const { addToCart } = useCart()
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'wishlist' | 'edit'>('overview')
  const [user, setUser] = useState(mockUser)
  const [editForm, setEditForm] = useState({ name: mockUser.name, email: mockUser.email, bio: mockUser.bio, location: mockUser.location, phone: mockUser.phone })

  function handleSave(e: FormEvent) {
    e.preventDefault()
    setUser(prev => ({ ...prev, ...editForm }))
    setActiveTab('overview')
    showToast('✓ Profile updated successfully!')
  }

  const tabs: { key: typeof activeTab; label: string; icon: string }[] = [
    { key: 'overview', label: 'Overview', icon: '👤' },
    { key: 'orders', label: 'My Orders', icon: '📦' },
    { key: 'wishlist', label: 'Wishlist', icon: '❤️' },
    { key: 'edit', label: 'Edit Profile', icon: '✏️' },
  ]

  return (
    <>
      <Navbar />
      <div className="flex-1 px-6 py-12 max-w-6xl mx-auto w-full fade-in">
        {/* Page Header */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-1">My Profile</h1>
            <p className="m-0 text-gray-500 dark:text-gray-400">Manage your account, orders, and collection.</p>
          </div>
          <button
            onClick={() => navigate('/gallery')}
            className="px-4 py-1.5 text-sm font-medium rounded-md bg-transparent border-2 border-[#1a1a2e] text-[#1a1a2e] dark:border-white dark:text-white cursor-pointer transition-all duration-300 hover:bg-[#1a1a2e] hover:text-white dark:hover:bg-white dark:hover:text-[#1a1a2e]"
          >
            🖼️ Browse Gallery
          </button>
        </div>

        <div className="flex gap-7 items-start flex-wrap md:flex-nowrap fade-in-2">
          {/* Sidebar */}
          <div className="flex flex-col gap-4 min-w-[240px] w-full md:w-auto">
            {/* Profile Card */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-6 py-8 shadow-sm flex flex-col items-center gap-3 text-center">
              <div className="w-20 h-20 rounded-full bg-[rgba(212,175,55,0.15)] flex items-center justify-center text-5xl">
                {user.avatar}
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-0.5">{user.name}</h2>
                <p className="text-sm text-[#d4af37] font-semibold m-0">{user.role}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Member since {user.joined}</p>
              </div>
              <div className="w-full border-t border-gray-100 dark:border-gray-700 pt-4 flex flex-col gap-1.5 text-sm text-gray-500 dark:text-gray-400">
                <span>📍 {user.location}</span>
                <span>✉️ {user.email}</span>
                <span>📞 {user.phone}</span>
              </div>
            </div>

            {/* Stats */}
            {[
              { icon: '📦', label: 'Total Orders', value: String(recentOrders.length) },
              { icon: '❤️', label: 'Wishlist Items', value: String(wishlist.length) },
              { icon: '⭐', label: 'Reviews Given', value: '4' },
            ].map(s => (
              <div
                key={s.label}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 border-l-4 border-l-[#d4af37] rounded-xl px-5 py-4 flex items-center gap-4 shadow-sm"
              >
                <span className="text-2xl">{s.icon}</span>
                <div>
                  <span className="block text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest font-semibold">{s.label}</span>
                  <span className="block text-xl font-extrabold text-gray-900 dark:text-white">{s.value}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Main Content */}
          <div className="flex-1 w-full">
            {/* Tabs */}
            <div className="flex gap-2 flex-wrap mb-6 border-b border-gray-200 dark:border-gray-700 pb-1">
              {tabs.map(t => (
                <button
                  key={t.key}
                  onClick={() => setActiveTab(t.key)}
                  className={`px-4 py-2 text-sm font-semibold rounded-t-md transition-all duration-200 border-b-[3px] -mb-px cursor-pointer
                    ${activeTab === t.key
                      ? 'border-[#d4af37] text-[#d4af37]'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-300'}`}
                >
                  {t.icon} {t.label}
                </button>
              ))}
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="flex flex-col gap-5 fade-in">
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-7 py-6 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">About Me</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{user.bio}</p>
                </div>
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-7 py-6 shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Account Details</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {[
                      { label: 'Full Name', value: user.name },
                      { label: 'Email', value: user.email },
                      { label: 'Location', value: user.location },
                      { label: 'Phone', value: user.phone },
                      { label: 'Role', value: user.role },
                      { label: 'Member Since', value: user.joined },
                    ].map(d => (
                      <div key={d.label}>
                        <span className="block text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest font-semibold mb-0.5">{d.label}</span>
                        <span className="text-gray-900 dark:text-white font-medium">{d.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3 flex-wrap">
                  <button
                    onClick={() => setActiveTab('edit')}
                    className="px-6 py-2.5 text-sm font-bold rounded-xl bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer transition-all duration-300 hover:bg-[#c49b2a] hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    ✏️ Edit Profile
                  </button>
                  <button
                    onClick={() => navigate('/reviews')}
                    className="px-6 py-2.5 text-sm font-semibold rounded-xl bg-transparent border-2 border-[#1a1a2e] dark:border-white text-[#1a1a2e] dark:text-white cursor-pointer transition-all duration-300 hover:bg-[#1a1a2e] hover:text-white dark:hover:bg-white dark:hover:text-[#1a1a2e]"
                  >
                    ⭐ My Reviews
                  </button>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="fade-in">
                <div className="w-full overflow-x-auto rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                  <table className="w-full border-collapse bg-white dark:bg-gray-800 min-w-[520px]" id="orders-table">
                    <thead className="bg-[#1a1a2e]">
                      <tr>
                        {['Order #', 'Artwork', 'Amount', 'Date', 'Status'].map(h => (
                          <th key={h} className="px-4 py-4 font-semibold text-white text-left text-xs uppercase tracking-wide whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {recentOrders.map(order => (
                        <tr key={order.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-[rgba(212,175,55,0.06)] transition-all">
                          <td className="px-4 py-3 text-sm font-bold text-[#d4af37]">{order.id}</td>
                          <td className="px-4 py-3 text-sm text-gray-700 dark:text-gray-200 font-medium">{order.artwork}</td>
                          <td className="px-4 py-3 text-sm font-bold text-gray-900 dark:text-white">{order.amount}</td>
                          <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{order.date}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-block px-3 py-0.5 rounded-full text-xs font-semibold ${order.statusColor}`}>
                              {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-center mt-6 text-sm text-gray-400 dark:text-gray-500">
                  Showing {recentOrders.length} orders.{' '}
                  <button onClick={() => navigate('/gallery')} className="text-[#d4af37] underline cursor-pointer bg-transparent border-none hover:text-[#c49b2a]">Browse more art →</button>
                </p>
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div className="flex flex-col gap-4 fade-in">
                {wishlist.map(item => (
                  <div
                    key={item.id}
                    className="flex items-center gap-5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 py-4 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-[#d4af37] flex-wrap"
                  >
                    <img src={item.img} alt={item.name} className="w-[90px] h-[80px] object-cover rounded-md flex-shrink-0" />
                    <div className="flex-1 min-w-[150px]">
                      <h4 className="m-0 mb-0.5 text-lg font-semibold text-gray-900 dark:text-white">{item.name}</h4>
                      <p className="m-0 text-sm text-gray-500 dark:text-gray-400">By {item.artist}</p>
                      <strong className="text-[#d4af37] text-lg">${item.price.toLocaleString()}</strong>
                    </div>
                    <div className="flex gap-2.5">
                      <button
                        onClick={() => { addToCart(item.id, item.name, item.price, item.img); showToast(`🛒 "${item.name}" added to cart!`) }}
                        className="px-4 py-2 text-sm rounded-md bg-[#d4af37] text-[#1a1a2e] font-bold border-none cursor-pointer hover:bg-[#c49b2a] transition-all"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={() => navigate('/gallery')}
                        className="px-4 py-2 text-sm rounded-md bg-transparent border-2 border-[#1a1a2e] dark:border-white text-[#1a1a2e] dark:text-white font-medium cursor-pointer hover:bg-[#1a1a2e] hover:text-white transition-all"
                      >
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Edit Profile Tab */}
            {activeTab === 'edit' && (
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-[20px] shadow-xl p-8 fade-in">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-5">Edit Your Profile</h3>
                <form id="profile-edit-form" onSubmit={handleSave}>
                  {[
                    { label: 'Full Name', key: 'name', type: 'text', ph: 'Your name' },
                    { label: 'Email Address', key: 'email', type: 'email', ph: 'your@email.com' },
                    { label: 'Location', key: 'location', type: 'text', ph: 'City, Country' },
                    { label: 'Phone', key: 'phone', type: 'tel', ph: '+1 234 567 8900' },
                  ].map(f => (
                    <div key={f.key} className="flex flex-col mb-4">
                      <label className="font-medium text-gray-900 dark:text-white text-sm mb-1.5">{f.label}</label>
                      <input
                        type={f.type} placeholder={f.ph} required={f.key !== 'phone'}
                        value={editForm[f.key as keyof typeof editForm]}
                        onChange={e => setEditForm({ ...editForm, [f.key]: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                  ))}
                  <div className="flex flex-col mb-5">
                    <label className="font-medium text-gray-900 dark:text-white text-sm mb-1.5">Bio</label>
                    <textarea
                      placeholder="Tell us about yourself…" rows={3}
                      value={editForm.bio}
                      onChange={e => setEditForm({ ...editForm, bio: e.target.value })}
                      className={`${inputCls} resize-y`}
                    />
                  </div>
                  <div className="flex gap-3 flex-wrap">
                    <button type="submit" className="px-8 py-3.5 text-base font-bold rounded-xl bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer transition-all duration-300 hover:bg-[#c49b2a] hover:-translate-y-0.5 hover:shadow-xl">
                      Save Changes ✓
                    </button>
                    <button type="button" onClick={() => setActiveTab('overview')} className="px-8 py-3.5 text-base font-semibold rounded-xl bg-transparent border-2 border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 cursor-pointer transition-all hover:border-gray-400">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
