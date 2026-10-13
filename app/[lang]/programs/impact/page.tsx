import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { FeatureIcon } from '../../../components/icons'
import { ArchSplit, Cards, ProgramHero } from '../../../components/sections'
import { Testimonials } from '../../../components/Testimonials'
import { Accent, ButtonLink, Eyebrow, JsonLd, SectionHeader } from '../../../components/ui'
import { isLocale } from '../../../i18n/config'
import { getDictionary } from '../../../i18n/dictionaries'
import { breadcrumbJsonLd, pageMetadata } from '../../../lib/seo'
import { href, mailto } from '../../../lib/site'
import { getTestimonials } from '../../../lib/testimonials'

type Props = { params: Promise<{ lang: string }> }
const path = '/programs/impact'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return isLocale(lang) ? pageMetadata(lang, path, getDictionary(lang).meta.pages.impactProgram) : {}
}

export default async function ImpactProgramPage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const p = dict.impactProgram
  const [problem, mission, who] = p.why.tiles
  const [give, sponsor, partner] = p.help.items
  const partnerMail = mailto(p.partnerSubject)

  return (
    <>
      <ProgramHero lang={lang} dict={dict} id="impact" title={p.title} lede={p.lede} facts={p.facts} photo="friends" imageAlt={p.imageAlt}>
        <ButtonLink href={href(lang, '/donate')}>{dict.common.supportChild}</ButtonLink>
        <ButtonLink href="#help" variant="ligne">{dict.common.becomePartner}</ButtonLink>
      </ProgramHero>

      <section className="wrap">
        <SectionHeader eyebrow={p.why.eyebrow} title={p.why.title} />
        <div className="bento" style={{ gridAutoRows: 'minmax(250px, auto)' }}>
          <div className="tuile t-b s4 m2"><FeatureIcon name="target" /><h3>{problem.title}</h3><p>{problem.text}</p></div>
          <div className="tuile t-d s4 m2"><FeatureIcon name="compass" /><h3>{mission.title}</h3><p>{mission.text}</p></div>
          <div className="tuile t-a s4 m2"><FeatureIcon name="team" /><h3>{who.title}</h3><p>{who.text}</p></div>
        </div>
      </section>

      <section className="wrap ecoles" style={{ paddingTop: 0 }}>
        <ArchSplit photo="pupil" alt={p.activities.imageAlt}>
          <Eyebrow>{p.activities.eyebrow}</Eyebrow>
          <h2 style={{ marginTop: 16 }}><Accent text={p.activities.title} /></h2>
          <p className="lede" style={{ marginTop: 20 }}>{p.activities.text}</p>
          <Cards items={p.activities.items.map((title) => ({ title }))} numbered={false} />
          <ButtonLink href={href(lang, '/gallery')} variant="encre">{p.activities.cta}</ButtonLink>
        </ArchSplit>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <SectionHeader eyebrow={p.needs.eyebrow} title={p.needs.title}><p>{p.needs.text}</p></SectionHeader>
        <Cards items={p.needs.items.map((title) => ({ title }))} columns={4} />
        <p className="note-chiffres">{p.partners}</p>
      </section>

      <Testimonials layout="duo" title={p.testimonialsTitle} {...getTestimonials(lang, dict, 'impact')} />

      <section className="wrap" style={{ paddingTop: 0 }} id="help">
        <SectionHeader eyebrow={p.help.eyebrow} title={p.help.title} />
        <div className="formules x3">
          <div className="formule vedette"><h3>{give.title}</h3><p>{give.text}</p><ButtonLink href={href(lang, '/donate')} variant="soleil" small>{give.cta}</ButtonLink></div>
          <div className="formule"><h3>{sponsor.title}</h3><p>{sponsor.text}</p><ButtonLink href={href(lang, '/donate#sponsor')} variant="ligne" small>{sponsor.cta}</ButtonLink></div>
          <div className="formule"><h3>{partner.title}</h3><p>{partner.text}</p><ButtonLink href={partnerMail} variant="ligne" small>{partner.cta}</ButtonLink></div>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd(lang, [[dict.common.breadcrumbPrograms, '/programs'], [dict.programs.impact.name, path]])} />
    </>
  )
}
