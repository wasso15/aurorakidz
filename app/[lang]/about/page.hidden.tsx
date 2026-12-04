import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { FeatureIcon, PersonIcon, type FeatureIconName } from '../../components/icons'
import { ArchSplit, PageHero } from '../../components/sections'
import { Accent, ButtonLink, Eyebrow, JsonLd, SectionHeader } from '../../components/ui'
import { isLocale } from '../../i18n/config'
import { getDictionary } from '../../i18n/dictionaries'
import { breadcrumbJsonLd, pageMetadata } from '../../lib/seo'
import { href, mailto } from '../../lib/site'

type Props = { params: Promise<{ lang: string }> }
const path = '/about'

// icon and tile style of the story / vision / mission cards and of the three values, in order
const cardLook: [FeatureIconName, string][] = [['book', 't-a'], ['eye', 't-d'], ['target', 't-b']]
const valueIcons: FeatureIconName[] = ['open', 'cap', 'team']

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return isLocale(lang) ? pageMetadata(lang, path, getDictionary(lang).meta.pages.about) : {}
}

export default async function AboutPage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const a = dict.about

  return (
    <>
      <PageHero eyebrow={a.eyebrow} title={a.title} lede={a.lede}>
        <ButtonLink href={href(lang, '/programs')}>{dict.impactPage.ctaPrograms}</ButtonLink>
        <ButtonLink href={href(lang, '/donate')} variant="ligne">{dict.common.supportChild}</ButtonLink>
      </PageHero>

      <section className="wrap">
        <div className="recit">
          <div>
            <Eyebrow>{a.why.eyebrow}</Eyebrow>
            <h2 style={{ marginTop: 16 }}><Accent text={a.why.title} /></h2>
          </div>
          <div><p>{a.why.p1}</p><p>{a.why.p2}</p></div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <div className="bento" style={{ gridAutoRows: 'minmax(300px, auto)' }}>
          {a.cards.map((card, i) => (
            <div key={card.title} className={`tuile ${cardLook[i][1]} s4 m2`}>
              <FeatureIcon name={cardLook[i][0]} /><h3>{card.title}</h3><p>{card.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <SectionHeader eyebrow={a.values.eyebrow} title={a.values.title} />
        <div className="bento" style={{ gridAutoRows: 'minmax(220px, auto)' }}>
          {a.values.items.map((value, i) => (
            <div key={value.title} className="tuile s4 m2"><FeatureIcon name={valueIcons[i]} /><h3>{value.title}</h3><p>{value.text}</p></div>
          ))}
        </div>
      </section>

      <section className="wrap ecoles" style={{ paddingTop: 0 }}>
        <ArchSplit photo="group" alt={a.imageAlt}>
          <Eyebrow>{a.pedagogy.eyebrow}</Eyebrow>
          <h2 style={{ marginTop: 16 }}><Accent text={a.pedagogy.title} /></h2>
          <p className="lede" style={{ margin: '20px 0 30px' }}>{a.pedagogy.text}</p>
          <ButtonLink href={href(lang, '/gallery')} variant="encre">{dict.home.gallery.cta}</ButtonLink>
        </ArchSplit>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }} id="team">
        <SectionHeader eyebrow={a.team.eyebrow} title={a.team.title}><p>{a.team.text}</p></SectionHeader>
        <div className="equipe">
          {a.team.members.map((member) => (
            <div key={member.role} className="membre">
              <div className="avatar"><PersonIcon /></div>
              <b>{member.name}</b>
              <span>{member.role}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }} id="partners">
        <div className="bande centre">
          <Eyebrow>{a.partners.eyebrow}</Eyebrow>
          <h2><Accent text={a.partners.title} /></h2>
          <p>{a.partners.text}</p>
          <div className="cta"><ButtonLink href={mailto(a.partners.subject)}>{dict.common.becomePartner}</ButtonLink></div>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd(lang, [[dict.nav.about, path]])} />
    </>
  )
}
