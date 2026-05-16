import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-white pt-14 pb-6 px-6 mt-auto">
      {/* Footer Grid */}
      <div className="flex flex-wrap justify-between max-w-6xl mx-auto mb-10 gap-10">

        {/* Brand */}
        <div className="flex flex-col min-w-[200px] flex-1">
          <h2 className="text-2xl font-bold text-white mb-4">
            🎨 My Art <span className="text-[#d4af37]">Exhibition</span>
          </h2>
          <p className="text-white/60 text-sm mb-2">
            Connecting people through the universal language of art since 2026.
          </p>
          {/* Social Icons */}
          <div className="flex gap-3 mt-3">
            {[
              { icon: 'f', label: 'Facebook' },
              { icon: '𝕏', label: 'Twitter/X' },
              { icon: 'in', label: 'LinkedIn' },
              { icon: '▶', label: 'YouTube' },
              { icon: '📸', label: 'Instagram' },
            ].map(({ icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/70 text-sm no-underline transition-all duration-300 hover:bg-[#d4af37] hover:text-[#1a1a2e]"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Explore */}
        <div className="flex flex-col min-w-[160px] flex-1">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-[#d4af37] mb-4">Explore</h3>
          {[
            { to: '/home',    label: 'Home' },
            { to: '/gallery', label: 'Gallery' },
            { to: '/artists', label: 'Artists' },
            { to: '/about',   label: 'About Us' },
            { to: '/reviews', label: 'Reviews' },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className="text-white/60 no-underline text-sm mb-2.5 block transition-all duration-300 hover:text-[#d4af37] hover:pl-1"
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* Account */}
        <div className="flex flex-col min-w-[160px] flex-1">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-[#d4af37] mb-4">Account</h3>
          {[
            { to: '/login',     label: 'Login' },
            { to: '/signup',    label: 'Register' },
            { to: '/profile',   label: 'My Profile' },
            { to: '/cart',      label: 'My Cart' },
            { to: '/dashboard', label: 'Dashboard' },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className="text-white/60 no-underline text-sm mb-2.5 block transition-all duration-300 hover:text-[#d4af37] hover:pl-1"
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* Contact Info */}
        <div className="flex flex-col min-w-[200px] flex-1">
          <h3 className="text-sm font-semibold uppercase tracking-widest text-[#d4af37] mb-4">Contact Info</h3>
          <p className="text-white/60 text-sm mb-2">📍 123 Gallery Lane, Art City</p>
          <p className="text-white/60 text-sm mb-2">✉️ info@myartexhibition.com</p>
          <p className="text-white/60 text-sm mb-2">📞 +1 234 567 8900</p>
          <p className="text-white/60 text-sm mb-2">🕐 Mon–Fri: 10am – 8pm</p>
          <NavLink
            to="/contact"
            className="mt-3 inline-block px-5 py-2 text-sm font-bold rounded-lg bg-[#d4af37] text-[#1a1a2e] no-underline transition-all duration-300 hover:bg-[#c49b2a] hover:-translate-y-0.5 w-fit"
          >
            ✉️ Contact Us
          </NavLink>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-t border-white/10 max-w-6xl mx-auto mb-5" />

      {/* Bottom */}
      <div className="flex justify-between flex-wrap gap-3 max-w-6xl mx-auto text-white/40 text-xs">
        <span>© 2026 My Art Exhibition. All Rights Reserved.</span>
        <div className="flex gap-4">
          <a href="#" className="text-white/40 no-underline hover:text-[#d4af37] transition-all">Privacy Policy</a>
          <a href="#" className="text-white/40 no-underline hover:text-[#d4af37] transition-all">Terms of Service</a>
        </div>
        <span>Designed with ❤️ for art lovers</span>
      </div>
    </footer>
  )
}
