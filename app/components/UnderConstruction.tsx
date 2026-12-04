import type { Metadata } from 'next'
import Image from 'next/image'
import { locales, type Locale } from '../i18n/config'
import { getDictionary } from '../i18n/dictionaries'
import { href, missionDonatePath, site } from '../lib/site'
import { Accent, ButtonLink } from './ui'

export function constructionMetadata(lang: Locale): Metadata {
  return { title: getDictionary(lang).construction.title, robots: { index: false, follow: true } }
}

/** What every page shows while it is not ready (siteOpen in app/lib/site.ts). `path`: the page asked for. */
export function UnderConstruction({ lang, path }: { lang: Locale; path: string }) {
  const t = getDictionary(lang).construction
  const other = locales.find((l) => l !== lang) ?? lang
  return (
    <div className="chantier">
      <div className="chantier-haut">
        <Image src="/logo.png" alt={site.name} width={91} height={70} priority />
        <a href={href(other, path)} hrefLang={other} lang={other}>{t.language}</a>
      </div>
      <div className="chantier-corps">
        <h1><Accent text={t.heading} /></h1>
        <p>{t.text}</p>
        <ButtonLink href={href(lang, missionDonatePath)} variant="soleil">{t.cta}</ButtonLink>
      </div>
      <p className="chantier-bas">{t.contact} <a href={`mailto:${site.email}`}>{site.email}</a></p>
    </div>
  )
}
