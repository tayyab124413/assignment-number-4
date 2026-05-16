import React, { createContext, useContext, useState, useCallback } from 'react'

interface ToastContextType {
  showToast: (msg: string, duration?: number) => void
}

const ToastContext = createContext<ToastContextType | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState('')
  const [visible, setVisible] = useState(false)

  const showToast = useCallback((msg: string, duration = 4000) => {
    setMessage(msg)
    setVisible(true)
    setTimeout(() => setVisible(false), duration)
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast Notification — Tailwind styled */}
      <div
        className={`fixed bottom-7 right-7 z-[9999] max-w-[360px] px-6 py-4 rounded-xl font-medium
          bg-[#1a1a2e] text-white border-l-4 border-[#d4af37] shadow-2xl
          transition-all duration-300 pointer-events-none
          ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full'}`}
      >
        {message}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}
