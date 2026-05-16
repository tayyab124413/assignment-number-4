import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const { cartCount } = useCart()

  useEffect(() => {
    if (localStorage.getItem('theme') === 'dark') {
      document.documentElement.classList.add('dark')
      setDarkMode(true)
    }
  }, [])

  function toggleMenu() { setMenuOpen(prev => !prev) }

  function toggleDark() {
    if (darkMode) {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    } else {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    }
    setDarkMode(prev => !prev)
  }

  function closeMenu() { setMenuOpen(false) }

  const navLinks = [
    { to: '/home',      label: 'Home' },
    { to: '/gallery',   label: 'Gallery' },
    { to: '/artists',   label: 'Artists' },
    { to: '/about',     label: 'About' },
    { to: '/reviews',   label: 'Reviews' },
    { to: '/contact',   label: 'Contact' },
    { to: '/dashboard', label: 'Dashboard' },
  ]

  const linkCls = (isActive: boolean, mobile: boolean) =>
    `block px-3 py-2 text-sm font-medium transition-all duration-300 rounded-md
     ${mobile ? 'px-7 rounded-none' : ''}
     ${isActive
       ? 'text-[#d4af37] font-semibold bg-[rgba(212,175,55,0.15)]'
       : 'text-white/80 hover:text-white hover:bg-[rgba(212,175,55,0.15)]'}`

  return (
    <nav className="flex justify-between items-center px-10 h-[70px] bg-[#1a1a2e] shadow-[0_2px_20px_rgba(0,0,0,0.2)] sticky top-0 z-[1000]">
      {/* Brand */}
      <NavLink
        to="/home"
        onClick={closeMenu}
        className="flex items-center gap-2 text-xl font-extrabold text-white tracking-wide no-underline whitespace-nowrap"
      >
        🎨 My Art <span className="text-[#d4af37]">Exhibition</span>
      </NavLink>

      {/* Hamburger */}
      <button
        className="md:hidden flex items-center bg-transparent text-white text-2xl px-2 py-1 border-none cursor-pointer hover:bg-white/10 rounded transition-all"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Nav Links */}
      <ul
        className={`
          flex items-center gap-1 list-none m-0 p-0
          md:flex md:flex-row md:static md:w-auto md:bg-transparent md:shadow-none md:py-0
          ${menuOpen
            ? 'flex flex-col absolute top-[70px] left-0 w-full bg-[#16213e] py-4 gap-0 shadow-2xl z-50'
            : 'hidden md:flex'}
        `}
      >
        {/* Main nav links */}
        {navLinks.map(({ to, label }) => (
          <li key={to} className={menuOpen ? 'w-full' : ''}>
            <NavLink
              to={to}
              onClick={closeMenu}
              className={({ isActive }) => linkCls(isActive, menuOpen)}
            >
              {label}
            </NavLink>
          </li>
        ))}

        {/* Cart */}
        <li className={menuOpen ? 'w-full' : ''}>
          <NavLink
            to="/cart"
            onClick={closeMenu}
            className={({ isActive }) => linkCls(isActive, menuOpen)}
          >
            🛒 Cart{' '}
            {cartCount > 0 && (
              <span className="inline-block bg-[#d4af37] text-[#1a1a2e] text-[0.7rem] font-extrabold px-1.5 py-[1px] rounded-full ml-0.5 align-middle leading-snug">
                {cartCount}
              </span>
            )}
          </NavLink>
        </li>

        {/* Account Dropdown */}
        <li className={`relative group ${menuOpen ? 'w-full' : ''}`}>
          <a
            href="#"
            className="block px-3 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-[rgba(212,175,55,0.15)] rounded-md transition-all duration-300"
          >
            Account ▾
          </a>
          <div className="hidden group-hover:flex flex-col absolute top-[calc(100%+8px)] right-0 bg-white rounded-xl shadow-2xl min-w-[160px] overflow-hidden border border-gray-100 z-50">
            <NavLink
              to="/login"
              onClick={closeMenu}
              className="block px-5 py-3 text-sm text-gray-800 border-b border-gray-100 hover:bg-[rgba(212,175,55,0.12)] hover:text-[#d4af37] transition-all"
            >
              🔑 Login
            </NavLink>
            <NavLink
              to="/signup"
              onClick={closeMenu}
              className="block px-5 py-3 text-sm text-gray-800 border-b border-gray-100 hover:bg-[rgba(212,175,55,0.12)] hover:text-[#d4af37] transition-all"
            >
              ✨ Register
            </NavLink>
            <NavLink
              to="/profile"
              onClick={closeMenu}
              className="block px-5 py-3 text-sm text-gray-800 hover:bg-[rgba(212,175,55,0.12)] hover:text-[#d4af37] transition-all"
            >
              👤 My Profile
            </NavLink>
          </div>
        </li>

        {/* Dark Mode Toggle */}
        <li>
          <button
            className="bg-transparent text-white/80 border border-white/30 px-3 py-1.5 text-sm rounded-md cursor-pointer hover:bg-white/10 hover:text-white hover:border-white/60 transition-all duration-300 text-lg"
            title="Toggle dark mode"
            onClick={toggleDark}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </li>
      </ul>
    </nav>
  )
}
