import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CheckIcon, FeatureIcon, type FeatureIconName } from '../../../components/icons'
import { Faq, ProgramHero } from '../../../components/sections'
import { SchoolForm } from '../../../components/SchoolForm'
import { Testimonials } from '../../../components/Testimonials'
import { Accent, ButtonLink, Eyebrow, JsonLd, SectionHeader } from '../../../components/ui'
import { isLocale } from '../../../i18n/config'
import { getDictionary } from '../../../i18n/dictionaries'
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '../../../lib/seo'
import { mailto, site } from '../../../lib/site'
import { getTestimonials } from '../../../lib/testimonials'

type Props = { params: Promise<{ lang: string }> }
const path = '/programs/schoollab'

// one icon and one tile style per item of the offer, in order
const offerLook: [FeatureIconName, string][] = [
  ['search', 't-d'], ['screen', ''], ['cap', 't-a'], ['flask', 't-b'], ['heart', 't-s'], ['chart', ''],
]

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return isLocale(lang) ? pageMetadata(lang, path, getDictionary(lang).meta.pages.schoollab) : {}
}

export default async function SchoolLabPage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const s = dict.schoollab

  return (
    <>
      <ProgramHero lang={lang} dict={dict} id="schoollab" title={s.title} lede={s.lede} facts={s.facts} photo="classroom" imageAlt={s.imageAlt}>
        <ButtonLink href="#request" variant="soleil">{s.ctaRequest}</ButtonLink>
        <ButtonLink href="#pathway" variant="ligne">{s.ctaPath}</ButtonLink>
      </ProgramHero>

      <section className="wrap" id="pathway">
        <SectionHeader eyebrow={s.path.eyebrow} title={s.path.title}><p>{s.path.text}</p></SectionHeader>
        <div className="journee">
          {dict.steps.map((step, i) => (
            <div key={step.title} className="moment"><span className="num">0{i + 1}</span><b>{step.title}</b><p>{step.text}</p></div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <SectionHeader eyebrow={s.offer.eyebrow} title={s.offer.title} />
        <div className="bento" style={{ gridAutoRows: 'minmax(226px, auto)' }}>
          {s.offer.items.map((item, i) => (
            <div key={item.title} className={`tuile ${offerLook[i][1]} s4${i === s.offer.items.length - 1 ? ' m2' : ''}`}>
              <FeatureIcon name={offerLook[i][0]} /><h3>{item.title}</h3><p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Testimonials layout="duo" title={s.testimonialsTitle} {...getTestimonials(lang, dict, 'schoollab')} />

      <div className="wrap" id="request">
        <div className="formulaire">
          <div>
            <Eyebrow>{s.form.eyebrow}</Eyebrow>
            <h2 style={{ marginTop: 16 }}><Accent text={s.form.title} /></h2>
            <p className="lede" style={{ marginTop: 20 }}>{s.form.text}</p>
            <ul>{dict.steps.map((step) => <li key={step.title}><CheckIcon />{step.title}</li>)}</ul>
          </div>
          <SchoolForm labels={s.form} mailto={mailto(s.form.mailSubject)} email={site.email} />
        </div>
      </div>

      <section className="wrap" id="faq">
        <SectionHeader eyebrow={dict.common.faq} title={s.faqTitle} />
        <Faq items={s.faq} />
      </section>

      <JsonLd data={breadcrumbJsonLd(lang, [[dict.common.breadcrumbPrograms, '/programs'], [dict.programs.schoollab.name, path]])} />
      <JsonLd data={faqJsonLd(s.faq)} />
    </>
  )
}
