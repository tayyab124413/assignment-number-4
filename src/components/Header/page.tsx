interface HeaderProps {
  badge?: string
  title: string
  titleAccent?: string
  subtitle?: string
  children?: React.ReactNode
}

export default function Header({ badge, title, titleAccent, subtitle, children }: HeaderProps) {
  return (
    <div className="relative text-center px-10 py-20 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] rounded-[20px] mb-14 overflow-hidden text-white">
      {/* Radial glow overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(212,175,55,0.15)_0%,transparent_60%)] pointer-events-none" />

      {badge && (
        <div className="relative inline-block bg-[#d4af37] text-[#1a1a2e] px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-5">
          {badge}
        </div>
      )}

      <h1 className="relative text-5xl font-extrabold text-white leading-tight mb-2">
        {title}{' '}
        {titleAccent && <span className="text-[#d4af37]">{titleAccent}</span>}
      </h1>

      {subtitle && (
        <p className="relative text-white/80 text-lg max-w-[620px] mx-auto mt-3 mb-8 leading-relaxed">
          {subtitle}
        </p>
      )}

      {children && <div className="relative">{children}</div>}
    </div>
  )
}
