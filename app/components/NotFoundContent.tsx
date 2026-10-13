'use client'

import { usePathname } from 'next/navigation'
import { defaultLocale, isLocale } from '../i18n/config'
import { Accent, ButtonLink } from './ui'

type Texts = Record<string, { title: string; text: string; cta: string }>

export function NotFoundContent({ texts }: { texts: Texts }) {
  const prefix = (usePathname() ?? '').split('/')[1] ?? ''
  const lang = isLocale(prefix) ? prefix : defaultLocale
  const t = texts[lang]
  return (
    <div className="hero-page" style={{ paddingBottom: 60 }}>
      <div className="wrap">
        <span className="eyebrow">404</span>
        <h1><Accent text={t.title} /></h1>
        <p className="lede">{t.text}</p>
        <div className="cta"><ButtonLink href={`/${lang}`}>{t.cta}</ButtonLink></div>
      </div>
    </div>
  )
}
