import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { defaultLocale, isLocale, locales } from '../i18n/config'
import { getDictionary } from '../i18n/dictionaries'

// Image shown when a page of the site is shared (WhatsApp, Facebook, LinkedIn, X…), one per language.
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Aurora Kidz'
export const generateStaticParams = () => locales.map((lang) => ({ lang }))

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const dict = getDictionary(isLocale(lang) ? lang : defaultLocale)
  const title = dict.home.hero.title.replace(/\*/g, '')
  const logo = `data:image/png;base64,${(await readFile(join(process.cwd(), 'public/logo.png'))).toString('base64')}`

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: 'linear-gradient(160deg, #c8102e 40%, #9a0c24)', color: '#fbf6ee' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 136, height: 112, borderRadius: 28, background: '#fbf6ee' }}>
            {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
            <img src={logo} width={104} height={80} />
          </div>
          <div style={{ display: 'flex', fontSize: 54, fontWeight: 800, letterSpacing: -2 }}>
            aurora<span style={{ color: '#ffb81c' }}>kidz</span>
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 24, whiteSpace: 'nowrap' }}>
          <span>{dict.home.hero.eyebrow}</span>
          <span style={{ display: 'flex', flexShrink: 0, background: '#ffb81c', color: '#17152b', padding: '12px 26px', borderRadius: 999, fontWeight: 700 }}>
            {dict.home.ribbon.slice(0, 3).join(' · ')}
          </span>
        </div>
      </div>
    ),
    size,
  )
}
