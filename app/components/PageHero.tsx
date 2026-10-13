import type { ReactNode } from 'react'

export function PageHero({
  pill,
  title,
  subtitle,
  children,
}: {
  pill: string
  title: ReactNode
  subtitle?: string
  children?: ReactNode
}) {
  return (
    <section
      className="pt-40 pb-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #6B0000, #8B0000, #C41230, #D0021B)' }}
    >
      <div className="absolute inset-0 stripe-pattern" />
      <div className="max-w-4xl mx-auto px-6 relative text-center">
        <div className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full text-xs font-700 tracking-widest uppercase"
          style={{ background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)' }}>
          {pill}
        </div>
        <h1
          className="text-4xl lg:text-5xl xl:text-6xl font-900 leading-tight text-white mb-5"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="text-white/78 text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
        )}
        {children}
      </div>
    </section>
  )
}
