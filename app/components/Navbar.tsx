'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

const navLinks = [
  { label: 'Notre impact', href: '/impact' },
  { label: 'Pour les écoles', href: '/ecoles' },
  { label: 'À propos', href: '/a-propos' },
  { label: 'Actualités', href: '/actualites' },
]

const programItems = [
  {
    href: '/programmes/bootcamp',
    emoji: '💻',
    name: 'Aurora Kidz Bootcamp',
    desc: 'Vacances numériques, cent pour cent pratique.',
    cta: 'Voir les sessions',
  },
  {
    href: '/programmes/impact',
    emoji: '🌟',
    name: 'Aurora Kidz Impact',
    desc: 'Accès à l\'éducation numérique pour les enfants vulnérables.',
    cta: 'Soutenir un enfant',
  },
  {
    href: '/programmes/schoollab',
    emoji: '🏫',
    name: 'Aurora SchoolLab',
    desc: 'Transformation numérique des établissements scolaires.',
    cta: 'Transformer mon école',
  },
]

/* ─── Programmes dropdown (desktop) ─── */
function ProgramsDropdown({ scrolled }: { scrolled: boolean }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className="flex items-center gap-1 text-[13px] font-600 transition-colors whitespace-nowrap"
        style={{ color: scrolled ? '#444' : 'rgba(255,255,255,0.88)' }}
      >
        Nos programmes
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
          style={{ width: 340 }}
        >
          <div className="rounded-2xl bg-white overflow-hidden" style={{ boxShadow: '0 24px 60px rgba(0,0,0,0.18)', border: '1px solid rgba(0,0,0,0.06)' }}>
            {programItems.map(item => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-start gap-3 px-5 py-4 transition-colors hover:bg-[rgba(208,2,27,0.05)] border-b border-gray-50 last:border-b-0"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: 'rgba(208,2,27,0.08)' }}>
                  {item.emoji}
                </div>
                <div className="min-w-0">
                  <div className="font-800 text-sm text-gray-900">{item.name}</div>
                  <div className="text-xs text-gray-500 leading-snug mt-0.5 mb-1">{item.desc}</div>
                  <span className="text-xs font-700" style={{ color: 'var(--crimson)' }}>{item.cta} →</span>
                </div>
              </Link>
            ))}
            <Link
              href="/programmes"
              onClick={() => setOpen(false)}
              className="block text-center text-xs font-700 uppercase tracking-widest py-3"
              style={{ color: 'var(--crimson)', background: 'var(--cream)' }}
            >
              Voir tous nos programmes
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

/* ─── Programmes accordion (mobile) ─── */
function ProgramsAccordion({ onNavigate }: { onNavigate: () => void }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        className="flex items-center justify-between w-full text-sm font-600 text-gray-700"
      >
        Nos programmes
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
          style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div className="flex flex-col gap-3 mt-3 pl-3 border-l-2" style={{ borderColor: 'rgba(208,2,27,0.2)' }}>
          {programItems.map(item => (
            <Link key={item.href} href={item.href} onClick={onNavigate} className="text-sm text-gray-600">
              {item.emoji} {item.name}
            </Link>
          ))}
          <Link href="/programmes" onClick={onNavigate} className="text-sm font-700" style={{ color: 'var(--crimson)' }}>
            Voir tous nos programmes
          </Link>
        </div>
      )}
    </div>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    handler()
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav
      className="navbar fixed top-0 left-0 right-0 z-50"
      style={{
        background: scrolled ? 'rgba(255,255,255,0.97)' : 'transparent',
        boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.09)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 flex-shrink-0">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
            style={{ background: 'var(--crimson)' }}
          >
            A
          </div>
          <span
            className="font-bold text-lg tracking-tight"
            style={{ fontFamily: 'var(--font-display)', color: scrolled ? '#1a1a1a' : '#fff' }}
          >
            Aurora Kidz
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-6">
          <ProgramsDropdown scrolled={scrolled} />
          {navLinks.map(item => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[13px] font-600 transition-colors whitespace-nowrap"
              style={{ color: scrolled ? '#444' : 'rgba(255,255,255,0.88)' }}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Dual CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/#donate"
            className="text-[13px] font-700 rounded-full px-4 py-2 transition-all border"
            style={{
              color: scrolled ? 'var(--crimson)' : '#fff',
              borderColor: scrolled ? 'var(--crimson)' : 'rgba(255,255,255,0.5)',
              background: 'transparent',
            }}
          >
            Soutenir notre mission
          </Link>
          <Link href="/programmes/bootcamp" className="btn-primary" style={{ padding: '0.55rem 1.25rem', fontSize: '0.8125rem' }}>
            Inscrire mon enfant
          </Link>
        </div>

        {/* Mobile */}
        <button className="lg:hidden p-2" onClick={() => setMenuOpen(!menuOpen)}
          style={{ color: scrolled ? '#1a1a1a' : '#fff' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            {menuOpen
              ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
              : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
            }
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-5 flex flex-col gap-4 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <ProgramsAccordion onNavigate={() => setMenuOpen(false)} />
          {navLinks.map(item => (
            <Link key={item.label} href={item.href} className="text-sm font-600 text-gray-700" onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
            <Link href="/programmes/bootcamp" className="btn-primary text-sm w-full text-center" onClick={() => setMenuOpen(false)}>
              Inscrire mon enfant
            </Link>
            <Link href="/#donate" className="text-sm font-700 py-2.5 rounded-full border-2 w-full text-center transition-colors"
              style={{ color: 'var(--crimson)', borderColor: 'var(--crimson)' }} onClick={() => setMenuOpen(false)}>
              Soutenir notre mission
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
