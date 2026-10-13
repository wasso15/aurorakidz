import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero, Stats } from '../../components/sections'
import { Testimonials } from '../../components/Testimonials'
import { Accent, ButtonLink, JsonLd } from '../../components/ui'
import { isLocale } from '../../i18n/config'
import { getDictionary } from '../../i18n/dictionaries'
import { breadcrumbJsonLd, pageMetadata } from '../../lib/seo'
import { href } from '../../lib/site'
import { getTestimonials } from '../../lib/testimonials'

type Props = { params: Promise<{ lang: string }> }
const path = '/impact'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return isLocale(lang) ? pageMetadata(lang, path, getDictionary(lang).meta.pages.impact) : {}
}

export default async function ImpactPage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const p = dict.impactPage

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lede={p.lede} />

      <section className="wrap" style={{ paddingTop: 48 }}>
        <Stats dict={dict} />
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <div className="bande centre">
          <h2><Accent text={p.everyTitle} /></h2>
          <p>{p.everyText}</p>
        </div>
      </section>

      <Testimonials layout="full" title={p.testimonialsTitle} {...getTestimonials(lang, dict)} />

      <section className="wrap">
        <div className="centre">
          <h2><Accent text={p.ctaTitle} /></h2>
          <p>{p.ctaText}</p>
          <div className="cta">
            <ButtonLink href={href(lang, '/donate')}>{dict.common.supportChild}</ButtonLink>
            <ButtonLink href={href(lang, '/programs')} variant="ligne">{p.ctaPrograms}</ButtonLink>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd(lang, [[dict.nav.impact, path]])} />
    </>
  )
}
