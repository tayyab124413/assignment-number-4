import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, NavLink } from 'react-router-dom'
import Navbar from '../../components/Navbar/page'
import Footer from '../../components/Footer/page'
import { useToast } from '../../context/ToastContext'

export default function Signup() {
  const navigate = useNavigate()
  const { showToast } = useToast()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (password !== confirm) {
      showToast('⚠ Passwords do not match. Please try again.')
      return
    }
    showToast('✓ Account created! Redirecting to login…')
    setTimeout(() => navigate('/login'), 1500)
  }

  const inputClass = "w-full px-4 py-3 border-[1.5px] border-gray-200 rounded-md bg-gray-50 text-gray-900 text-base outline-none transition-all duration-300 focus:border-[#d4af37] focus:shadow-[0_0_0_3px_rgba(212,175,55,0.15)] focus:bg-white box-border"

  return (
    <>
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-6 py-12 min-h-[70vh] fade-in">
        <div className="w-full max-w-[500px] bg-white border border-gray-200 rounded-[20px] shadow-xl p-10 fade-in">
          {/* Header */}
          <div className="text-center mb-7">
            <div className="text-5xl mb-3">✨</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Create Your Account</h2>
            <p className="text-gray-500 m-0">Join us and explore the world of art. Completely free.</p>
          </div>

          <form id="signup-form" onSubmit={handleSubmit}>
            {/* Full Name */}
            <div className="flex flex-col mb-5">
              <label htmlFor="name" className="font-medium text-gray-900 text-sm mb-1.5">Full Name</label>
              <input
                type="text" id="name" placeholder="John Doe" required
                value={name} onChange={e => setName(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Email */}
            <div className="flex flex-col mb-5">
              <label htmlFor="email" className="font-medium text-gray-900 text-sm mb-1.5">Email Address</label>
              <input
                type="email" id="email" placeholder="name@example.com" required
                value={email} onChange={e => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Password */}
            <div className="flex flex-col mb-5">
              <label htmlFor="password" className="font-medium text-gray-900 text-sm mb-1.5">Password</label>
              <input
                type="password" id="password" placeholder="Create a strong password" required
                value={password} onChange={e => setPassword(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col mb-5">
              <label htmlFor="confirm-password" className="font-medium text-gray-900 text-sm mb-1.5">Confirm Password</label>
              <input
                type="password" id="confirm-password" placeholder="Re-enter your password" required
                value={confirm} onChange={e => setConfirm(e.target.value)}
                className={inputClass}
              />
            </div>

            {/* Terms Checkbox */}
            <div className="flex flex-row items-start gap-2.5 mb-6">
              <input
                type="checkbox" id="terms" required
                className="w-auto p-0 mt-0.5"
              />
              <label htmlFor="terms" className="font-normal cursor-pointer text-sm text-gray-700">
                I agree to the{' '}
                <a href="#" className="text-[#d4af37] underline text-sm hover:text-[#c49b2a]">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-[#d4af37] underline text-sm hover:text-[#c49b2a]">Privacy Policy</a>
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full px-8 py-3.5 text-lg font-bold rounded-xl bg-[#d4af37] text-[#1a1a2e] border-none cursor-pointer transition-all duration-300 hover:bg-[#c49b2a] hover:-translate-y-0.5 hover:shadow-xl"
            >
              Create Account ✨
            </button>
          </form>

          <p className="text-center mt-5 text-gray-600">
            Already have an account?{' '}
            <NavLink to="/login" className="text-[#d4af37] underline hover:text-[#c49b2a]">Sign in →</NavLink>
          </p>
        </div>
      </div>
      <Footer />
    </>
  )
}
