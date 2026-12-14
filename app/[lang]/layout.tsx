import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Instrument_Serif, Poppins } from 'next/font/google'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { Footer } from '../components/Footer'
import { MobileBar } from '../components/MobileBar'
import { Analytics } from '@vercel/analytics/next'
import { MetaPixel } from '../components/MetaPixel'
import { Motion } from '../components/Motion'
import { Navbar } from '../components/Navbar'
import { SiteChrome } from '../components/SiteChrome'
import { JsonLd } from '../components/ui'
import { isLocale, locales } from '../i18n/config'
import { getDictionary } from '../i18n/dictionaries'
import { campaignFlagScript } from '../lib/campaign'
import { organizationJsonLd } from '../lib/seo'
import { contactLink, href, programIds, site, siteOpen } from '../lib/site'
import '../globals.css'

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], axes: ['opsz'], variable: '--font-bricolage', display: 'swap' })
// Poppins is not a variable font: only the weights the stylesheet uses are loaded
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins', display: 'swap' })
const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', variable: '--font-instrument', display: 'swap' })

type Props = { children: ReactNode; params: Promise<{ lang: string }> }

// one static version of every page per language; any other prefix is a 404 (below)
export const generateStaticParams = () => locales.map((lang) => ({ lang }))

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const dict = getDictionary(lang)
  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.titleDefault, template: `%s | ${site.name}` },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    applicationName: site.name,
    creator: site.name,
    publisher: site.name,
    formatDetection: { telephone: false },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  }
}

export const viewport: Viewport = { themeColor: '#c8102e' }

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const c = dict.common

  return (
    <html lang={lang} className={`${bricolage.variable} ${poppins.variable} ${instrument.variable}`} suppressHydrationWarning>
      <body>
        {/* before anything is painted: tells the page whether a campaign is on today (see app/lib/campaign.ts) */}
        {siteOpen && campaignFlagScript && <script dangerouslySetInnerHTML={{ __html: campaignFlagScript }} />}
        <a className="skip" href="#content">{c.skip}</a>
        {siteOpen ? <SiteChrome><Navbar
          lang={lang}
          labels={{ ...dict.nav, ...c }}
          announcement={{ ...dict.announcement, href: href(lang, '/programs/bootcamp') }}
          programs={programIds.map((id) => {
            const p = dict.programs[id]
            return { id, name: p.name, audience: p.audienceShort, tagline: p.tagline, short: p.short.toLowerCase() }
          })}
        /></SiteChrome> : null}
        <main id="content">{children}</main>
        {siteOpen ? <SiteChrome><Footer lang={lang} dict={dict} />
        <MobileBar
          lang={lang}
          labels={{
            quickActions: c.quickActions,
            enroll: c.enroll,
            support: c.support,
            supportChild: c.supportChild,
            sessions: dict.bootcamp.ctaSessions,
            request: dict.schoollab.ctaRequest,
            give: dict.donation.submit,
            contact: site.whatsapp ? c.whatsapp : c.contactUs,
          }}
          contactHref={site.whatsapp ? contactLink('') : `mailto:${site.email}`}
          hasWhatsApp={Boolean(site.whatsapp)}
        /></SiteChrome> : null}
        <Motion />
        {/* visits, counted by Vercel Analytics (turn it on in the Vercel project: Analytics tab) */}
        <Analytics />
        <MetaPixel />
        <JsonLd data={organizationJsonLd(lang)} />
      </body>
    </html>
  )
}
