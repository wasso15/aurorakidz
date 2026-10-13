'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { locales, type Locale } from '../i18n/config'
import { ArrowIcon, ChevronIcon, CloseIcon, LogoMark, MenuIcon } from './icons'

export type NavProgram = { id: string; name: string; audience: string; tagline: string; short: string }
export type NavAnnouncement = { strong: string; text: string; link: string; href: string }
export type NavLabels = {
  main: string; home: string; programs: string; gallery: string; impact: string; news: string; about: string
  hesitate: string; compare: string; support: string; supportChild: string; enroll: string
  openMenu: string; closeMenu: string; menu: string; language: string; otherLanguageAria: string
}

function Logo({ lang, label }: { lang: Locale; label: string }) {
  return (
    <Link className="logo" href={`/${lang}`} aria-label={`Aurora Kidz, ${label}`}>
      <LogoMark />
      <span>aurora<span>kidz</span></span>
    </Link>
  )
}

/** FR | EN toggle: same page, other language. */
function LanguageSwitch({ lang, labels }: { lang: Locale; labels: NavLabels }) {
  const pathname = usePathname() ?? `/${lang}`
  return (
    <div className="langue" role="group" aria-label={labels.language}>
      {locales.map((l) => (
        <Link
          key={l}
          href={pathname.replace(/^\/[a-z]{2}(?=\/|$)/, `/${l}`)}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? 'true' : undefined}
          aria-label={l === lang ? undefined : labels.otherLanguageAria}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  )
}

export function Navbar({ lang, labels, programs, announcement }: { lang: Locale; labels: NavLabels; programs: NavProgram[]; announcement: NavAnnouncement }) {
  const pathname = usePathname() ?? ''
  const [dropdown, setDropdown] = useState(false)
  // set when the visitor closes the panel while still hovering or focusing it
  const [dismissed, setDismissed] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const dropdownRef = useRef<HTMLLIElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  // once the announcement strip has scrolled away, the bar is stuck to the top and turns to frosted glass
  const [stuck, setStuck] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  const to = (path: string) => `/${lang}${path}`
  const current = (path: string) => (pathname === to(path) ? ('page' as const) : undefined)
  const inPrograms = pathname.startsWith(to('/programs'))
  const links = [
    { href: to('/gallery'), label: labels.gallery, current: current('/gallery') },
    { href: to('/impact'), label: labels.impact, current: current('/impact') },
    { href: to('/news'), label: labels.news, current: current('/news') },
    { href: to('/about'), label: labels.about, current: current('/about') },
  ]
  const enrollHref = to('/programs/bootcamp#sessions')

  const closeOnLink = (e: MouseEvent<HTMLElement>, close: () => void) => { if ((e.target as HTMLElement).closest('a')) close() }

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const top = headerRef.current?.getBoundingClientRect().top ?? 1
      setStuck(window.scrollY > 4 && top <= 0.5)
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [pathname])

  useEffect(() => {
    if (!dropdown) return
    const onClick = (e: globalThis.MouseEvent) => { if (!dropdownRef.current?.contains(e.target as Node)) setDropdown(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDropdown(false) }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey) }
  }, [dropdown])

  useEffect(() => {
    document.body.classList.toggle('menu-ouvert', drawer)
    if (!drawer) return
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawer(false) }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); document.body.classList.remove('menu-ouvert') }
  }, [drawer])

  return (
    <>
      <div className="annonce">
        <div className="wrap">
          <p className="info">
            <i />
            <b>{announcement.strong}</b> · {announcement.text}
            <Link href={announcement.href}>{announcement.link} →</Link>
          </p>
          <div className="cote">
            <LanguageSwitch lang={lang} labels={labels} />
            <Link className="lien-don" href={to('/donate')}>{labels.supportChild} <ArrowIcon /></Link>
          </div>
        </div>
      </div>

      <header ref={headerRef} className={`nav${stuck ? ' verre' : ''}`}>
        <div className="barre wrap">
          <Logo lang={lang} label={labels.home} />
          <nav aria-label={labels.main}>
            <ul className="menu">
              <li ref={dropdownRef} className={`deroulant${dropdown ? ' ouvert' : ''}${dismissed ? ' ferme' : ''}`}
                onMouseEnter={() => setDismissed(false)}
                onMouseLeave={() => { setDropdown(false); setDismissed(false) }}
              >
                <button
                  className="lien"
                  type="button"
                  aria-expanded={dropdown}
                  aria-controls="sous-programmes"
                  aria-current={inPrograms ? 'true' : undefined}
                  onClick={() => { setDismissed(dropdown); setDropdown(!dropdown) }}
                >
                  {labels.programs} <ChevronIcon />
                </button>
                <div className="sous" id="sous-programmes" onClick={(e) => closeOnLink(e, () => { setDropdown(false); setDismissed(true) })}>
                  <div className="panneau">
                    <div className="trio">
                      {programs.map((p) => (
                        <Link key={p.id} className={`mini c-${p.id}`} href={to(`/programs/${p.id}`)}>
                          <small>{p.audience}</small>
                          <span className="rond"><ArrowIcon /></span>
                          <b>{p.name}</b>
                          <em>{p.tagline}</em>
                        </Link>
                      ))}
                    </div>
                    <div className="pied">
                      <span>{labels.hesitate}</span>
                      <Link href={to('/programs')}>{labels.compare} →</Link>
                    </div>
                  </div>
                </div>
              </li>
              {links.map((l) => (
                <li key={l.href}><Link href={l.href} aria-current={l.current}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div className="actions">
            <Link className="btn btn-carmin btn-sm" href={enrollHref}>{labels.enroll}</Link>
            <button className="burger" type="button" aria-label={labels.openMenu} aria-expanded={drawer} aria-controls="tiroir" onClick={() => setDrawer(true)}>
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <div className="tiroir" id="tiroir" role="dialog" aria-modal="true" aria-label={labels.menu} onClick={(e) => closeOnLink(e, () => setDrawer(false))}>
        <div className="tete">
          <Logo lang={lang} label={labels.home} />
          <div className="droite">
            <LanguageSwitch lang={lang} labels={labels} />
            <button ref={closeRef} className="fermer" type="button" aria-label={labels.closeMenu} onClick={() => setDrawer(false)}>
              <CloseIcon />
            </button>
          </div>
        </div>
        <details open>
          <summary>{labels.programs} <ChevronIcon /></summary>
          <div className="progs">
            {programs.map((p) => (
              <Link key={p.id} className={`ligne-prog c-${p.id}`} href={to(`/programs/${p.id}`)}>
                <span><b>{p.name}</b><small>{p.audience} · {p.short}</small></span>
                <span className="rond"><ArrowIcon /></span>
              </Link>
            ))}
          </div>
        </details>
        {links.map((l) => (
          <Link key={l.href} className="grand" href={l.href} aria-current={l.current}>{l.label}</Link>
        ))}
        <div className="bas-actions">
          <Link className="btn btn-carmin" href={enrollHref}>{labels.enroll} <span className="ar"><ArrowIcon /></span></Link>
          <Link className="btn btn-ligne" href={to('/donate')}>{labels.supportChild}</Link>
        </div>
      </div>
    </>
  )
}
