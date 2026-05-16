import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Footer from '../../components/Footer/page'
import { useToast } from '../../context/ToastContext'

type ArtworkStatus = 'On Display' | 'Archived' | 'Loaned' | 'Restoration'
interface Artwork { id: number; name: string; artist: string; year: number; status: ArtworkStatus }

const initialArtworks: Artwork[] = [
  { id: 1, name: 'Abstract Thoughts', artist: 'Jane Doe', year: 2024, status: 'On Display' },
  { id: 2, name: 'Classic Realism Portrait', artist: 'John Smith', year: 1802, status: 'Archived' },
  { id: 3, name: 'Modern Bronze Sculpture', artist: 'Alan Wake', year: 2019, status: 'On Display' },
  { id: 4, name: 'The Persistence of Memory', artist: 'Salvador Dali', year: 1931, status: 'Loaned' },
  { id: 5, name: 'Starry Night Replica', artist: 'Vincent V.', year: 1889, status: 'Restoration' },
  { id: 6, name: 'Waterlilies Series', artist: 'Claude M.', year: 1906, status: 'On Display' },
]

const statusColors: Record<ArtworkStatus, string> = {
  'On Display': 'bg-green-100 text-green-800',
  'Archived':   'bg-gray-200 text-gray-700',
  'Loaned':     'bg-blue-100 text-blue-800',
  'Restoration':'bg-yellow-100 text-yellow-800',
}

const inputCls = "w-full px-4 py-3 border-[1.5px] border-gray-200 rounded-md bg-gray-50 text-gray-900 text-base outline-none transition-all duration-300 focus:border-[#d4af37] focus:shadow-[0_0_0_3px_rgba(212,175,55,0.15)] focus:bg-white box-border"

function Modal({ title, sub, onClose, children }: { title: string; sub?: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 bg-black/55 z-[2000] flex items-center justify-center p-5">
      <div className="bg-white rounded-[20px] p-9 max-w-[520px] w-full shadow-2xl relative animate-[fadeInUp_0.3s_ease]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center border-none cursor-pointer text-lg hover:bg-red-500 hover:text-white transition-all"
        >✕</button>
        <h2 className="text-2xl font-bold text-gray-900 mb-1">{title}</h2>
        {sub && <p className="text-gray-500 mb-5">{sub}</p>}
        {children}
      </div>
    </div>
  )
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [artworks, setArtworks] = useState<Artwork[]>(initialArtworks)
  const [search, setSearch] = useState('')
  const [showAdd, setShowAdd] = useState(false)
  const [showUpdate, setShowUpdate] = useState(false)
  const [showOrders, setShowOrders] = useState(false)
  const [showStats, setShowStats] = useState(false)
  const [addForm, setAddForm] = useState({ name: '', artist: '', year: '', price: '', status: 'On Display' as ArtworkStatus })
  const [editForm, setEditForm] = useState({ name: 'Abstract Thoughts', artist: 'Jane Doe', year: '2024', status: 'On Display' as ArtworkStatus })

  const stats = [
    { icon: '🖼️', label: 'Total Artworks', target: 48 },
    { icon: '🎨', label: 'Artists', target: 12 },
    { icon: '👥', label: 'Visitors This Month', target: 1840 },
    { icon: '📦', label: 'Pending Orders', target: 7 },
    { icon: '💰', label: 'Revenue ($)', target: 24600 },
  ]

  const quickActions = [
    { icon: '➕', label: 'Add Artwork', action: () => setShowAdd(true) },
    { icon: '🖼️', label: 'View All Artworks', action: () => navigate('/gallery') },
    { icon: '✏️', label: 'Update Artwork', action: () => setShowUpdate(true) },
    { icon: '🎨', label: 'Manage Artists', action: () => navigate('/artists') },
    { icon: '📩', label: 'Messages', action: () => navigate('/contact') },
    { icon: '📦', label: 'Orders / Bookings', action: () => setShowOrders(true) },
    { icon: '📊', label: 'User Statistics', action: () => setShowStats(true) },
    { icon: '🔒', label: 'Logout', action: () => navigate('/login') },
  ]

  // Animated counters
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return
        const el = entry.target as HTMLSpanElement
        const target = parseInt(el.getAttribute('data-target') || '0')
        let cur = 0; const inc = target / 60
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

  // Canvas bar chart
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return
    const ctx = canvas.getContext('2d'); if (!ctx) return
    const data = [135, 210, 172, 260, 198, 330, 295]
    const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const max = Math.max(...data)
    const W = canvas.width, H = canvas.height
    const pad = { top: 30, bottom: 48, left: 52, right: 20 }
    const cW = W - pad.left - pad.right, cH = H - pad.top - pad.bottom
    const gap = cW / data.length, bW = gap * 0.6
    ctx.clearRect(0, 0, W, H)
    for (let g = 0; g <= 5; g++) {
      const gy = pad.top + (cH / 5) * g
      ctx.strokeStyle = '#e8e8e0'; ctx.lineWidth = 1
      ctx.beginPath(); ctx.moveTo(pad.left, gy); ctx.lineTo(W - pad.right, gy); ctx.stroke()
      ctx.fillStyle = '#999'; ctx.font = '11px Inter,sans-serif'; ctx.textAlign = 'right'
      ctx.fillText(String(Math.round(max * (5 - g) / 5)), pad.left - 6, gy + 4)
    }
    data.forEach((val, i) => {
      const bH = (val / max) * cH, x = pad.left + i * gap + (gap - bW) / 2, y = pad.top + cH - bH
      const gr = ctx.createLinearGradient(0, y, 0, y + bH)
      gr.addColorStop(0, '#d4af37'); gr.addColorStop(1, '#9a7b1a')
      ctx.fillStyle = gr
      const r = 5; ctx.beginPath()
      ctx.moveTo(x + r, y); ctx.lineTo(x + bW - r, y)
      ctx.quadraticCurveTo(x + bW, y, x + bW, y + r)
      ctx.lineTo(x + bW, y + bH); ctx.lineTo(x, y + bH)
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y)
      ctx.closePath(); ctx.fill()
      ctx.fillStyle = '#333'; ctx.font = 'bold 11px Inter,sans-serif'; ctx.textAlign = 'center'
      ctx.fillText(String(val), x + bW / 2, y - 8)
      ctx.fillStyle = '#888'; ctx.font = '12px Inter,sans-serif'
      ctx.fillText(labels[i], x + bW / 2, H - 12)
    })
  }, [])

  function handleAddArtwork(e: FormEvent) {
    e.preventDefault()
    setArtworks(prev => [...prev, { id: prev.length + 1, name: addForm.name, artist: addForm.artist, year: parseInt(addForm.year), status: addForm.status }])
    setShowAdd(false); showToast(`✓ "${addForm.name}" added to collection!`)
    setAddForm({ name: '', artist: '', year: '', price: '', status: 'On Display' })
  }

  const filtered = artworks.filter(a => a.name.toLowerCase().includes(search.toLowerCase()) || a.artist.toLowerCase().includes(search.toLowerCase()))

  return (
    <>
      <Navbar />
      <div className="flex-1 px-6 py-12 max-w-6xl mx-auto w-full fade-in">

        {/* Page header */}
        <div className="flex items-center justify-between flex-wrap gap-3 mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-1">Admin Dashboard</h1>
            <p className="m-0 text-gray-500">Welcome back! Here's your exhibition overview.</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button onClick={() => setShowAdd(true)} className="px-4 py-1.5 text-sm font-bold rounded-md bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer hover:bg-[#c49b2a] transition-all">+ Add Artwork</button>
            <button onClick={() => navigate('/gallery')} className="px-4 py-1.5 text-sm font-medium rounded-md bg-transparent border-2 border-[#1a1a2e] text-[#1a1a2e] cursor-pointer hover:bg-[#1a1a2e] hover:text-white transition-all">View Gallery</button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-5 mb-10 fade-in-2">
          {stats.map((s, i) => (
            <div key={s.label} className="flex-1 min-w-[180px] bg-white border border-gray-200 border-l-4 border-l-[#d4af37] rounded-xl px-7 py-6 flex items-center gap-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="text-[2.2rem] min-w-[48px] text-center">{s.icon}</div>
              <div>
                <span className="block text-xs text-gray-400 uppercase tracking-widest font-semibold mb-1">{s.label}</span>
                <span className="block text-[2rem] font-extrabold text-gray-900 leading-none" ref={el => { counterRefs.current[i] = el }} data-target={s.target}>0</span>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-10 fade-in-3">
          <h2 className="inline-block text-2xl font-bold text-gray-900 pb-3 border-b-[3px] border-[#d4af37] mb-5">Quick Actions</h2>
          <div className="flex flex-wrap gap-4">
            {quickActions.map(a => (
              <button key={a.label} onClick={a.action}
                className="flex-1 min-w-[140px] bg-white border border-gray-200 rounded-xl px-4 py-6 flex flex-col items-center gap-3 text-gray-900 font-semibold text-sm cursor-pointer shadow-sm transition-all duration-300 hover:bg-[#1a1a2e] hover:text-white hover:-translate-y-1 hover:shadow-lg hover:border-transparent"
              >
                <div className="text-3xl w-14 h-14 bg-[rgba(212,175,55,0.12)] rounded-lg flex items-center justify-center">{a.icon}</div>
                {a.label}
              </button>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="mb-10">
          <h2 className="inline-block text-2xl font-bold text-gray-900 pb-3 border-b-[3px] border-[#d4af37] mb-5">Weekly Visitor Trend</h2>
          <div className="bg-white border border-gray-200 rounded-xl p-7 shadow-sm overflow-x-auto">
            <canvas ref={canvasRef} id="visits-chart" width={780} height={300} className="max-w-full" />
          </div>
        </div>

        {/* Artwork Table */}
        <div className="mb-10">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-4">
            <h2 className="inline-block text-2xl font-bold text-gray-900 pb-3 border-b-[3px] border-[#d4af37]">Artwork Inventory</h2>
            <input type="text" placeholder="🔍 Search artworks…" value={search} onChange={e => setSearch(e.target.value)}
              className="max-w-[240px] px-3.5 py-2 text-sm border-[1.5px] border-gray-200 rounded-md bg-gray-50 outline-none focus:border-[#d4af37] transition-all"
            />
          </div>
          <div className="w-full overflow-x-auto rounded-xl shadow-sm border border-gray-200">
            <table className="w-full border-collapse bg-white min-w-[600px]" id="artworks-table">
              <thead className="bg-[#1a1a2e]">
                <tr>
                  {['ID', 'Artwork Name', 'Artist', 'Year', 'Status', 'Actions'].map(h => (
                    <th key={h} className="px-4 py-4 font-semibold text-white text-left text-xs uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(art => (
                  <tr key={art.id} className="border-b border-gray-100 hover:bg-[rgba(212,175,55,0.06)] transition-all">
                    <td className="px-4 py-3 text-sm text-gray-600">{art.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-700 font-medium">{art.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{art.artist}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{art.year}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-3 py-0.5 rounded-full text-xs font-semibold ${statusColors[art.status]}`}>{art.status}</span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button onClick={() => setShowUpdate(true)} className="px-2.5 py-1 text-xs rounded-md bg-[#d4af37] text-[#1a1a2e] font-bold border-none cursor-pointer hover:bg-[#c49b2a] transition-all">Edit</button>
                        <button onClick={() => { if (window.confirm(`Delete "${art.name}"?`)) { setArtworks(p => p.filter(a => a.id !== art.id)); showToast(`"${art.name}" deleted.`) } }}
                          className="px-2.5 py-1 text-xs rounded-md bg-red-600 text-white border-none cursor-pointer hover:bg-red-700 transition-all">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Log */}
        <div className="mb-10">
          <h2 className="inline-block text-2xl font-bold text-gray-900 pb-3 border-b-[3px] border-[#d4af37] mb-5">Recent Activity</h2>
          <div className="w-full overflow-x-auto rounded-xl shadow-sm border border-gray-200">
            <table className="w-full border-collapse bg-white">
              <thead className="bg-[#1a1a2e]">
                <tr>{['Time', 'Action', 'User', 'Details'].map(h => <th key={h} className="px-4 py-4 font-semibold text-white text-left text-xs uppercase tracking-wide">{h}</th>)}</tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100 hover:bg-[rgba(212,175,55,0.06)]"><td className="px-4 py-3 text-sm text-gray-600">Today 09:32</td><td className="px-4 py-3"><span className="inline-block px-3 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-800">Added</span></td><td className="px-4 py-3 text-sm text-gray-600">Admin</td><td className="px-4 py-3 text-sm text-gray-600">New artwork "Waterlilies Series" added</td></tr>
                <tr className="border-b border-gray-100 hover:bg-[rgba(212,175,55,0.06)]"><td className="px-4 py-3 text-sm text-gray-600">Today 08:14</td><td className="px-4 py-3"><span className="inline-block px-3 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">Updated</span></td><td className="px-4 py-3 text-sm text-gray-600">Admin</td><td className="px-4 py-3 text-sm text-gray-600">Status of "Starry Night Replica" → Restoration</td></tr>
                <tr className="border-b border-gray-100 hover:bg-[rgba(212,175,55,0.06)]"><td className="px-4 py-3 text-sm text-gray-600">Yesterday 17:45</td><td className="px-4 py-3"><span className="inline-block px-3 py-0.5 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-800">Loaned</span></td><td className="px-4 py-3 text-sm text-gray-600">Admin</td><td className="px-4 py-3 text-sm text-gray-600">"Persistence of Memory" loaned to City Museum</td></tr>
                <tr className="hover:bg-[rgba(212,175,55,0.06)]"><td className="px-4 py-3 text-sm text-gray-600">Yesterday 12:00</td><td className="px-4 py-3"><span className="inline-block px-3 py-0.5 rounded-full text-xs font-semibold bg-gray-200 text-gray-700">Archived</span></td><td className="px-4 py-3 text-sm text-gray-600">Admin</td><td className="px-4 py-3 text-sm text-gray-600">"Classic Realism Portrait" archived</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ADD ARTWORK MODAL */}
      {showAdd && (
        <Modal title="Add New Artwork" sub="Fill in the details to add a new piece to the collection." onClose={() => setShowAdd(false)}>
          <form onSubmit={handleAddArtwork}>
            {[{ label: 'Artwork Name', ph: 'e.g. Starry Night', key: 'name', type: 'text' }, { label: 'Artist', ph: 'e.g. Vincent van Gogh', key: 'artist', type: 'text' }, { label: 'Year Created', ph: 'e.g. 1889', key: 'year', type: 'number' }, { label: 'Price ($)', ph: 'e.g. 1500', key: 'price', type: 'number' }].map(f => (
              <div key={f.key} className="flex flex-col mb-4">
                <label className="font-medium text-gray-900 text-sm mb-1.5">{f.label}</label>
                <input type={f.type} placeholder={f.ph} required value={addForm[f.key as keyof typeof addForm]} onChange={e => setAddForm({ ...addForm, [f.key]: e.target.value })} className={inputCls} />
              </div>
            ))}
            <div className="flex flex-col mb-5">
              <label className="font-medium text-gray-900 text-sm mb-1.5">Status</label>
              <select value={addForm.status} onChange={e => setAddForm({ ...addForm, status: e.target.value as ArtworkStatus })} className={`${inputCls} cursor-pointer`}>
                <option>On Display</option><option>Archived</option><option>Loaned</option><option>Restoration</option>
              </select>
            </div>
            <button type="submit" className="w-full py-3.5 font-bold rounded-xl bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer hover:bg-[#c49b2a] transition-all">Add to Collection</button>
          </form>
        </Modal>
      )}

      {/* UPDATE ARTWORK MODAL */}
      {showUpdate && (
        <Modal title="Update Artwork" sub="Modify the details of the selected artwork." onClose={() => setShowUpdate(false)}>
          <form onSubmit={e => { e.preventDefault(); setShowUpdate(false); showToast('✓ Artwork updated successfully!') }}>
            {[{ label: 'Artwork Name', key: 'name', type: 'text' }, { label: 'Artist', key: 'artist', type: 'text' }, { label: 'Year', key: 'year', type: 'number' }].map(f => (
              <div key={f.key} className="flex flex-col mb-4">
                <label className="font-medium text-gray-900 text-sm mb-1.5">{f.label}</label>
                <input type={f.type} value={editForm[f.key as keyof typeof editForm]} onChange={e => setEditForm({ ...editForm, [f.key]: e.target.value })} className={inputCls} />
              </div>
            ))}
            <div className="flex flex-col mb-5">
              <label className="font-medium text-gray-900 text-sm mb-1.5">Status</label>
              <select value={editForm.status} onChange={e => setEditForm({ ...editForm, status: e.target.value as ArtworkStatus })} className={`${inputCls} cursor-pointer`}>
                <option>On Display</option><option>Archived</option><option>Loaned</option><option>Restoration</option>
              </select>
            </div>
            <button type="submit" className="w-full py-3.5 font-bold rounded-xl bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer hover:bg-[#c49b2a] transition-all">Save Changes</button>
          </form>
        </Modal>
      )}

      {/* ORDERS MODAL */}
      {showOrders && (
        <Modal title="Orders & Bookings" onClose={() => setShowOrders(false)}>
          <div className="w-full overflow-x-auto rounded-xl border border-gray-200">
            <table className="w-full border-collapse bg-white">
              <thead className="bg-[#1a1a2e]"><tr>{['Order #','Customer','Artwork','Amount','Status'].map(h=><th key={h} className="px-4 py-3 text-white text-left text-xs font-semibold uppercase">{h}</th>)}</tr></thead>
              <tbody>
                <tr className="border-b border-gray-100"><td className="px-4 py-3 text-sm">#1001</td><td className="px-4 py-3 text-sm">Alice Johnson</td><td className="px-4 py-3 text-sm">Abstract Thoughts</td><td className="px-4 py-3 text-sm">$1,200</td><td className="px-4 py-3"><span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-0.5 rounded-full">Paid</span></td></tr>
                <tr className="border-b border-gray-100"><td className="px-4 py-3 text-sm">#1002</td><td className="px-4 py-3 text-sm">Bob Martin</td><td className="px-4 py-3 text-sm">Classic Realism</td><td className="px-4 py-3 text-sm">$3,500</td><td className="px-4 py-3"><span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-0.5 rounded-full">Pending</span></td></tr>
                <tr className="border-b border-gray-100"><td className="px-4 py-3 text-sm">#1003</td><td className="px-4 py-3 text-sm">Carol Lee</td><td className="px-4 py-3 text-sm">Waterlilies Series</td><td className="px-4 py-3 text-sm">$2,800</td><td className="px-4 py-3"><span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-0.5 rounded-full">Processing</span></td></tr>
                <tr><td className="px-4 py-3 text-sm">#1004</td><td className="px-4 py-3 text-sm">David Kim</td><td className="px-4 py-3 text-sm">Color Symphony</td><td className="px-4 py-3 text-sm">$900</td><td className="px-4 py-3"><span className="bg-green-100 text-green-800 text-xs font-semibold px-3 py-0.5 rounded-full">Paid</span></td></tr>
              </tbody>
            </table>
          </div>
        </Modal>
      )}

      {/* USER STATS MODAL */}
      {showStats && (
        <Modal title="User Statistics" onClose={() => setShowStats(false)}>
          <div className="flex flex-wrap gap-4">
            {[{ icon: '👤', label: 'Registered Users', value: '284' }, { icon: '🛒', label: 'Total Orders', value: '57' }, { icon: '⭐', label: 'Avg. Rating', value: '4.8' }, { icon: '🔄', label: 'Return Visitors', value: '68%' }].map(s => (
              <div key={s.label} className="flex-1 min-w-[140px] bg-white border border-gray-200 border-l-4 border-l-[#d4af37] rounded-xl px-5 py-5 flex items-center gap-4 shadow-sm">
                <div className="text-3xl">{s.icon}</div>
                <div>
                  <span className="block text-xs text-gray-400 uppercase tracking-wide font-semibold mb-1">{s.label}</span>
                  <span className="block text-2xl font-extrabold text-gray-900">{s.value}</span>
                </div>
              </div>
            ))}
          </div>
        </Modal>
      )}

      <Footer />
    </>
  )
}
