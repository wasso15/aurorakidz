import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FilmArt } from '../../../components/FilmArt'
import { FilmPlayer } from '../../../components/FilmPlayer'
import { MissionDetails } from '../../../components/MissionDetails'
import { CheckIcon, FeatureIcon, PlayIcon, type FeatureIconName } from '../../../components/icons'
import { Faq, ProgramHero } from '../../../components/sections'
import { Accent, ButtonLink, Eyebrow, JsonLd, SectionHeader } from '../../../components/ui'
import { photoUrl } from '../../../content/photos'
import { currentMission, film, missions, report, tourIsSample, tourPartners, type Mission } from '../../../content/tour'
import { isLocale } from '../../../i18n/config'
import { getDictionary } from '../../../i18n/dictionaries'
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '../../../lib/seo'
import { contactLink, href, missionDonatePath } from '../../../lib/site'

type Props = { params: Promise<{ lang: string }> }
const path = '/programs/impact'

// the four reasons: the first in carmin, full width on phones like the last
const whyTiles = ['t-d', 't-a', 't-b', 't-s m2']
const whyIcons: FeatureIconName[] = ['open', 'screen', 'code', 'team']
const activityIcons: FeatureIconName[] = ['code', 'screen', 'spark', 'mic']
const promiseIcons: FeatureIconName[] = ['gift', 'heart', 'shield', 'eye']

const two = (n: number) => String(n).padStart(2, '0')

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return isLocale(lang) ? pageMetadata(lang, path, getDictionary(lang).meta.pages.impactProgram) : {}
}

export default async function ImpactProgramPage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const p = dict.impactProgram
  const t = p.tour
  const a = p.act
  const r = p.reports

  // the mission shown in detail: the first one that is not over
  const current = currentMission()
  const missionName = (m: Mission) => `${t.mission} ${two(m.number)}`
  const filmDate = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(film.availableOn))
  // eslint-disable-next-line @next/next/no-img-element
  const art = film.poster ? <img src={film.poster} alt={p.film.artAlt} /> : <FilmArt title={p.film.artAlt} />


  return (
    <>
      <ProgramHero
        lang={lang}
        dict={dict}
        id="impact"
        title={p.title}
        lede={p.lede}
        facts={p.facts}
        kicker={<><b>{dict.programs.impact.fullName}</b> · {p.initiative}</>}
        visual={
          <a className="photo affiche" href="#film" aria-label={`${p.film.watch} : ${p.film.name}`}>
            {art}
            <span className="legende">
              <span className="lecture"><PlayIcon /></span>
              <span><small>{p.film.eyebrow}</small><b>{p.film.name}</b></span>
            </span>
          </a>
        }
      >
        <ButtonLink href={href(lang, missionDonatePath)}>{p.ctaSupport}</ButtonLink>
        <ButtonLink href="#mission" variant="ligne">{p.ctaMission}</ButtonLink>
      </ProgramHero>

      <section className="salle" id="film">
        <div className="wrap">
          <div className="centre">
            <Eyebrow>{p.film.eyebrow}</Eyebrow>
            <h2><Accent text={p.film.title} /></h2>
            <p>{p.film.text}</p>
          </div>
          <FilmPlayer youtube={film.youtube} name={p.film.name} credit={p.film.credit} playLabel={p.film.play} availability={p.film.availableOn.replace('{date}', filmDate)}>
            {art}
          </FilmPlayer>
        </div>
      </section>

      <section className="wrap">
        <SectionHeader eyebrow={p.why.eyebrow} title={p.why.title}><p>{p.why.text}</p></SectionHeader>
        <div className="bento acces">
          {p.why.items.map((item, i) => (
            <div key={item.title} className={`tuile ${whyTiles[i]} s3`}>
              <FeatureIcon name={whyIcons[i]} />
              <span className="rang">{two(i + 1)}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="trajet">
        <div className="wrap">
          <SectionHeader eyebrow={p.how.eyebrow} title={p.how.title}><p>{p.how.text}</p></SectionHeader>
          <ol className="route">
            {p.how.steps.map((step, i) => (
              <li key={step.title} className="halte">
                <span className="borne">{i + 1}</span>
                <div><h3>{step.title}</h3><p>{step.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap">
        <div className="atelier">
          <div>
            <Eyebrow>{p.activities.eyebrow}</Eyebrow>
            <h2><Accent text={p.activities.title} /></h2>
            <p className="lede">{p.activities.text}</p>
            <figure className="vitrine">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photoUrl('keyboard', 960, 680)} alt={p.activities.imageAlt} loading="lazy" width={960} height={680} />
              <figcaption><CheckIcon />{p.activities.badge}</figcaption>
            </figure>
          </div>
          <ul className="savoirs">
            {p.activities.items.map((item, i) => (
              <li key={item.title}>
                <FeatureIcon name={activityIcons[i]} />
                <div><b>{item.title}</b><p>{item.text}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <div className="bande engagements">
          <div className="centre">
            <Eyebrow>{p.promises.eyebrow}</Eyebrow>
            <h2><Accent text={p.promises.title} /></h2>
          </div>
          <div className="promesses">
            {p.promises.items.map((item, i) => (
              <div key={item.title} className="promesse">
                <FeatureIcon name={promiseIcons[i]} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }} id="mission">
        <SectionHeader eyebrow={t.eyebrow} title={t.title} sample={tourIsSample && t.sampleSuffix}><p>{t.text}</p></SectionHeader>
        <ol className="missions">
          {missions.map((m) => (
            <li key={m.number} className={`onglet-m${m === current ? ' actif' : ''}`} aria-current={m === current ? 'step' : undefined}>
              <span className="statut">{t.status[m.status]}</span>
              <b>{missionName(m)}</b>
              <span>{m.month ? `${m.month[lang]}${m.city ? ` · ${m.city}` : ''}` : t.soon}</span>
            </li>
          ))}
          <li className="onglet-m suite"><b>{t.mission} {two(missions.length + 1)}…</b><span>{t.next}</span></li>
        </ol>

        <MissionDetails mission={current} lang={lang} labels={t}>
          <ButtonLink href={href(lang, missionDonatePath)} small>{t.cover}</ButtonLink>
        </MissionDetails>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }} id="agir">
        <div className="agir">
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <h2><Accent text={a.title} /></h2>
          <div className="portes">
            <div className="porte vedette">
              <small>{a.give.who}</small>
              <p>{a.give.text}</p>
              <ButtonLink href={href(lang, missionDonatePath)} variant="soleil">{a.give.cta}</ButtonLink>
            </div>
            <div className="porte">
              <small>{a.partner.who}</small>
              <p>{a.partner.text}</p>
              <ButtonLink href={contactLink(a.partner.message)} variant="ligne">{a.partner.cta}</ButtonLink>
            </div>
            <div className="porte">
              <small>{a.host.who}</small>
              <p>{a.host.text}</p>
              <ButtonLink href={contactLink(a.host.message)} variant="ligne">{a.host.cta}</ButtonLink>
            </div>
            <div className="porte large">
              <div><small>{a.volunteer.who}</small><p>{a.volunteer.text}</p></div>
              <ButtonLink href={contactLink(a.volunteer.message)} variant="ligne">{a.volunteer.cta}</ButtonLink>
            </div>
          </div>
          <p className="parrainage">{a.sponsor} <Link href={href(lang, '/donate#sponsor')}>{a.sponsorCta} →</Link></p>
          <p className="note-agir">{a.note}</p>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <div className="soutiens">
          <div>
            <h2><Accent text={p.partners.title} /></h2>
            <p>{p.partners.text}</p>
          </div>
          <div className="logos">
            {tourPartners.length > 0
              ? tourPartners.map((partner) => {
                  // eslint-disable-next-line @next/next/no-img-element
                  const logo = <img src={partner.logo} alt={partner.name} />
                  return partner.url
                    ? <a key={partner.name} className="logo-p" href={partner.url} rel="noopener">{logo}</a>
                    : <span key={partner.name} className="logo-p">{logo}</span>
                })
              : [1, 2].map((n) => <span key={n} className="logo-p vide">{p.partners.slot}</span>)}
            <ButtonLink href={contactLink(a.partner.message)}>{a.partner.cta}</ButtonLink>
          </div>
        </div>

        <div className="bilans">
          <div>
            <Eyebrow>{r.eyebrow}</Eyebrow>
            <h2><Accent text={r.title} /></h2>
            <p>{r.text}</p>
          </div>
          <div className="cases-b">
            <div><b>{report.children ?? '—'}</b><span>{r.children}</span></div>
            <div><b>{report.projects ?? '—'}</b><span>{r.projects}</span></div>
            <div><b>{report.donations ?? '—'}</b><span>{r.donations}</span></div>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }} id="faq">
        <SectionHeader eyebrow={dict.common.faq} title={p.faqTitle} />
        <Faq items={p.faq} />
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <div className="appel">
          <h2><Accent text={p.final.title} /></h2>
          <p>{p.final.text}</p>
          <div className="cta">
            <ButtonLink href={href(lang, missionDonatePath)} variant="encre">{p.ctaSupport}</ButtonLink>
            <ButtonLink href={contactLink(a.host.message)} variant="ligne">{p.final.ctaHost}</ButtonLink>
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd(lang, [[dict.common.breadcrumbPrograms, '/programs'], [dict.programs.impact.name, path]])} />
      <JsonLd data={faqJsonLd(p.faq)} />
    </>
  )
}
