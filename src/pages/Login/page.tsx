import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, NavLink } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Footer from '../../components/Footer/page'
import { useToast } from '../../context/ToastContext'

export default function Login() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      showToast('⚠ Please fill in all fields.')
      return
    }
    showToast('✓ Signing you in…')
    setTimeout(() => navigate('/dashboard'), 1000)
  }

  return (
    <>
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-6 py-12 min-h-[70vh] fade-in">
        <div className="w-full max-w-[480px] bg-white border border-gray-200 rounded-[20px] shadow-xl p-10 fade-in">
          {/* Header */}
          <div className="text-center mb-7">
            <div className="text-5xl mb-3">🔑</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Welcome Back</h2>
            <p className="text-gray-500 m-0">Sign in to access your account and the dashboard.</p>
          </div>

          <form id="login-form" onSubmit={handleSubmit}>
            {/* Email */}
            <div className="flex flex-col mb-5">
              <label htmlFor="email" className="font-medium text-gray-900 text-sm mb-1.5">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="name@example.com"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-3 border-[1.5px] border-gray-200 rounded-md bg-gray-50 text-gray-900 text-base outline-none transition-all duration-300 focus:border-[#d4af37] focus:shadow-[0_0_0_3px_rgba(212,175,55,0.15)] focus:bg-white box-border"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col mb-5">
              <label htmlFor="password" className="font-medium text-gray-900 text-sm mb-1.5">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-[1.5px] border-gray-200 rounded-md bg-gray-50 text-gray-900 text-base outline-none transition-all duration-300 focus:border-[#d4af37] focus:shadow-[0_0_0_3px_rgba(212,175,55,0.15)] focus:bg-white box-border"
              />
            </div>

            {/* Remember & Forgot */}
            <div className="flex flex-row justify-between items-center mb-6">
              <label className="flex items-center gap-2 font-normal cursor-pointer">
                <input type="checkbox" className="w-auto p-0" /> Remember me
              </label>
              <a href="#" className="text-[#d4af37] underline text-sm hover:text-[#c49b2a]">Forgot password?</a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full px-8 py-3.5 text-lg font-bold rounded-xl bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer transition-all duration-300 hover:bg-[#c49b2a] hover:-translate-y-0.5 hover:shadow-xl"
            >
              Sign In →
            </button>
          </form>

          <p className="text-center mt-5 text-gray-600">
            Don't have an account?{' '}
            <NavLink to="/signup" className="text-[#d4af37] underline hover:text-[#c49b2a]">
              Create one free →
            </NavLink>
          </p>

          <hr className="border-t border-gray-200 my-5" />

          <p className="text-center text-xs text-gray-400">
            By signing in you agree to our{' '}
            <a href="#" className="text-[#d4af37] underline text-xs hover:text-[#c49b2a]">Terms</a> and{' '}
            <a href="#" className="text-[#d4af37] underline text-xs hover:text-[#c49b2a]">Privacy Policy</a>.
          </p>
        </div>
      </div>
      <Footer />
    </>
  )
}
