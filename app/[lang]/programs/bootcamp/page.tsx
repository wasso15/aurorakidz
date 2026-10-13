import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { FeatureIcon } from '../../../components/icons'
import { Faq, ProgramHero } from '../../../components/sections'
import { Testimonials } from '../../../components/Testimonials'
import { ButtonLink, JsonLd, SectionHeader } from '../../../components/ui'
import { photoUrl } from '../../../content/photos'
import { sessions, sessionsAreSamples } from '../../../content/sessions'
import { isLocale } from '../../../i18n/config'
import { getDictionary } from '../../../i18n/dictionaries'
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '../../../lib/seo'
import { mailto } from '../../../lib/site'
import { getTestimonials } from '../../../lib/testimonials'

type Props = { params: Promise<{ lang: string }> }
const path = '/programs/bootcamp'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return isLocale(lang) ? pageMetadata(lang, path, getDictionary(lang).meta.pages.bootcamp) : {}
}

export default async function BootcampPage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const b = dict.bootcamp
  const s = b.sessions
  const [coding, robotics, ai, creation] = b.topics.items

  return (
    <>
      <ProgramHero lang={lang} dict={dict} id="bootcamp" title={b.title} lede={b.lede} facts={b.facts} photo="tablet" imageAlt={b.imageAlt}>
        <ButtonLink href="#sessions" variant="soleil">{b.ctaSessions}</ButtonLink>
        <ButtonLink href="#day" variant="ligne">{b.ctaDay}</ButtonLink>
      </ProgramHero>

      <section className="wrap" id="sessions">
        <SectionHeader eyebrow={s.eyebrow} title={s.title} sample={sessions.length > 0 && sessionsAreSamples && s.sampleSuffix}>
          <p>{s.text}</p>
        </SectionHeader>
        {sessions.length === 0 ? (
          <div className="attente">
            <div><h3>{s.emptyTitle}</h3><p>{s.emptyText}</p></div>
            <ButtonLink href={mailto(s.notifySubject)}>{s.notify}</ButtonLink>
          </div>
        ) : (
          <div className="sessions">
            {sessions.map((session) => {
              const full = session.seatsLeft === 0
              const title = session.title[lang]
              const enrolBody = s.mailBody.replace('{session}', title).replace('{dates}', session.dates[lang])
              return (
                <div key={session.id} className={`session${full ? ' complet' : ''}`}>
                  <div className="date"><small>{session.label[lang]}</small>{session.dates[lang]}</div>
                  <div>
                    <h3>{title}</h3>
                    <div className="tags">{session.tags.map((tag) => <span key={tag.fr} className="puce">{tag[lang]}</span>)}</div>
                  </div>
                  <div>
                    <div className="jauge"><i style={{ width: `${Math.round(100 * (1 - session.seatsLeft / session.seats))}%` }} /></div>
                    <div className="places">
                      {full ? s.full : s.left.replace('{n}', String(session.seatsLeft)).replace('{total}', String(session.seats))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
                    <span className="prix">{session.price}</span>
                    {full ? (
                      <ButtonLink href={mailto(s.notifySubject, title)} variant="ligne" small>{s.notify}</ButtonLink>
                    ) : (
                      <ButtonLink href={mailto(s.mailSubject, enrolBody)} small>{s.enroll}</ButtonLink>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <SectionHeader eyebrow={b.topics.eyebrow} title={b.topics.title} />
        <div className="bento">
          <div className="tuile t-d s5"><FeatureIcon name="code" /><h3>{coding.title}</h3><p>{coding.text}</p></div>
          <div className="tuile t-s s4"><FeatureIcon name="robot" /><h3>{robotics.title}</h3><p>{robotics.text}</p></div>
          <div className="tuile t-a s3"><FeatureIcon name="spark" /><h3>{ai.title}</h3><p>{ai.text}</p></div>
          <div className="tuile t-b s4 m2"><FeatureIcon name="pencil" /><h3>{creation.title}</h3><p>{creation.text}</p></div>
          <div className="tuile t-photo s8 r1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoUrl('group', 1200, 520, true)} alt="" loading="lazy" width={1200} height={520} />
            <div><h3>{b.topics.photoTitle}</h3><p>{b.topics.photoText}</p></div>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 0 }} id="day">
        <SectionHeader eyebrow={b.day.eyebrow} title={b.day.title} />
        <div className="journee">
          {b.day.moments.map((m) => (
            <div key={m.time} className="moment"><time>{m.time}</time><b>{m.title}</b><p>{m.text}</p></div>
          ))}
        </div>
      </section>

      <Testimonials layout="duo" title={b.testimonialsTitle} {...getTestimonials(lang, dict, 'bootcamp')} />

      <section className="wrap" style={{ paddingTop: 0 }} id="faq">
        <SectionHeader eyebrow={dict.common.faq} title={b.faqTitle} />
        <Faq items={b.faq} />
      </section>

      <JsonLd data={breadcrumbJsonLd(lang, [[dict.common.breadcrumbPrograms, '/programs'], [dict.programs.bootcamp.name, path]])} />
      <JsonLd data={faqJsonLd(b.faq)} />
    </>
  )
}
