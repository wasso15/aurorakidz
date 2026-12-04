import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHero, ProgramCards } from '../../components/sections'
import { ButtonLink, JsonLd, SectionHeader } from '../../components/ui'
import { isLocale } from '../../i18n/config'
import { getDictionary } from '../../i18n/dictionaries'
import { breadcrumbJsonLd, pageMetadata } from '../../lib/seo'
import { href, programIds } from '../../lib/site'

type Props = { params: Promise<{ lang: string }> }
const path = '/programs'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  return isLocale(lang) ? pageMetadata(lang, path, getDictionary(lang).meta.pages.programs) : {}
}

export default async function ProgramsPage({ params }: Props) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  const dict = getDictionary(lang)
  const p = dict.programsPage

  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lede={p.lede} />

      <section className="wrap" style={{ paddingTop: 48 }}>
        <ProgramCards lang={lang} dict={dict} />
      </section>

      <section className="wrap" style={{ paddingTop: 0 }}>
        <SectionHeader eyebrow={dict.nav.compare} title={p.compareTitle} />
        <div className="comparatif">
          {programIds.map((id) => {
            const program = dict.programs[id]
            return (
              <div key={id} className="colonne">
                <h3><i className={`c-${id}`} />{program.fullName}</h3>
                <dl>
                  <div><dt>{p.rows.audience}</dt><dd>{program.audienceShort}</dd></div>
                  <div><dt>{p.rows.model}</dt><dd>{program.model}</dd></div>
                  <div><dt>{p.rows.goal}</dt><dd>{program.long}</dd></div>
                </dl>
                <ButtonLink href={href(lang, `/programs/${id}`)} variant={id === 'bootcamp' ? 'carmin' : 'encre'}>{p.discover} {program.name}</ButtonLink>
              </div>
            )
          })}
        </div>
      </section>

      <JsonLd data={breadcrumbJsonLd(lang, [[dict.common.breadcrumbPrograms, path]])} />
    </>
  )
}
