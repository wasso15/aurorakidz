import Link from 'next/link'
import type { ReactNode } from 'react'
import { photoUrl, photos, type PhotoKey } from '../content/photos'
import { stats, statsArePlaceholders, type StatKey } from '../content/stats'
import { missions } from '../content/tour'
import type { Locale } from '../i18n/config'
import type { Dictionary } from '../i18n/dictionaries'
import { href, programIds, type ProgramId } from '../lib/site'
import { ArrowIcon } from './icons'
import { Accent, Eyebrow } from './ui'

const programPhoto: Record<ProgramId, PhotoKey> = { bootcamp: 'headphones', impact: 'friends', schoollab: 'classroom' }

/** The three program cards, each in its own colour. The Impact card names the tour's coming mission. */
export function ProgramCards({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const mission = missions.find((m) => m.status === 'preparing' || m.status === 'ongoing')
  const t = dict.impactProgram.tour
  return (
    <div className="programmes">
      {programIds.map((id) => {
        const p = dict.programs[id]
        return (
          <Link key={id} className={`carte c-${id}`} href={href(lang, `/programs/${id}`)}>
            <div className="haut"><span className="public">{p.audience}</span><span className="rond"><ArrowIcon /></span></div>
            <h3>{p.name}</h3>
            <div className="accroche">{p.tagline}</div>
            <p>{p.card}</p>
            {id === 'impact' && mission ? (
              <span className="prochaine">
                <i aria-hidden="true" />
                {[`${t.mission} ${String(mission.number).padStart(2, '0')}`, mission.month?.[lang], mission.city].filter(Boolean).join(' · ')}
              </span>
            ) : null}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="photo"><img src={photoUrl(programPhoto[id], 800, 620, id === 'impact')} alt="" loading="lazy" width={800} height={620} /></div>
          </Link>
        )
      })}
    </div>
  )
}

type ProgramHeroProps = {
  lang: Locale
  dict: Dictionary
  id: ProgramId
  title: string
  lede: string
  facts: string[]
  photo?: PhotoKey
  imageAlt?: string
  /** Line above the title, e.g. who runs the program. */
  kicker?: ReactNode
  /** Replaces the photo in the arch; it brings its own `photo` class. */
  visual?: ReactNode
  children: ReactNode
}

/** Coloured header of a program page, followed by the links to the two other programs. */
export function ProgramHero({ lang, dict, id, title, lede, facts, photo, imageAlt, kicker, visual, children }: ProgramHeroProps) {
  return (
    <>
      <div className={`hero-prog c-${id}`}>
        <div className="wrap">
          <div className="grille">
            <div>
              <nav className="fil" aria-label="Breadcrumb">
                <Link href={href(lang, '/programs')}>{dict.common.breadcrumbPrograms}</Link> &nbsp;/&nbsp; {dict.programs[id].name}
              </nav>
              {kicker ? <p className="signature">{kicker}</p> : null}
              <h1><Accent text={title} /></h1>
              <p className="lede">{lede}</p>
              <div className="faits">{facts.map((f) => <span key={f} className="puce">{f}</span>)}</div>
              <div className="cta">{children}</div>
            </div>
            {visual ?? (photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <div className="photo"><img src={photoUrl(photo, 900, 1040, true)} alt={imageAlt ?? ''} width={900} height={1040} fetchPriority="high" /></div>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap">
        <nav className="passerelle" aria-label={dict.common.allPrograms}>
          <span>{dict.common.allPrograms}</span>
          {programIds.map((p) => (
            <Link key={p} href={href(lang, `/programs/${p}`)} aria-current={p === id ? 'page' : undefined}>
              <i className={`c-${p}`} />{dict.programs[p].name}
            </Link>
          ))}
        </nav>
      </div>
    </>
  )
}

/** Simple page header on the cream background. */
export function PageHero({ eyebrow, title, lede, sample, children }: { eyebrow: string; title: string; lede: string; sample?: string | false; children?: ReactNode }) {
  return (
    <div className="hero-page">
      <div className="wrap">
        <Eyebrow sample={sample}>{eyebrow}</Eyebrow>
        <h1><Accent text={title} /></h1>
        <p className="lede">{lede}</p>
        {children ? <div className="cta">{children}</div> : null}
      </div>
    </div>
  )
}

/** Numbered cards (the four SchoolLab steps) or plain cards. */
export function Cards({ items, columns, numbered = true }: { items: { title: string; text?: string }[]; columns?: 3 | 4; numbered?: boolean }) {
  return (
    <div className={`etapes${columns ? ` x${columns}` : ''}${numbered ? '' : ' nus'}`}>
      {items.map((s) => (
        <div key={s.title} className="etape"><b>{s.title}</b>{s.text ? <p>{s.text}</p> : null}</div>
      ))}
    </div>
  )
}

/** Impact figures. While they are placeholders, a note says so. */
export function Stats({ dict, keys }: { dict: Dictionary; keys?: StatKey[] }) {
  const shown = keys ? stats.filter((s) => keys.includes(s.key)) : stats
  return (
    <>
      <div className={`bilan${shown.length > 3 ? ' x6' : ''}`}>
        {shown.map((s) => (
          <div key={s.key} className="chiffre"><b>{s.value}</b><span>{dict.stats.labels[s.key]}</span></div>
        ))}
      </div>
      {statsArePlaceholders ? <p className="note-chiffres">{dict.stats.note}</p> : null}
    </>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((item, i) => (
        <details key={item.q} open={i === 0}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  )
}

/** Photo in an arch, beside a block of content. */
export function ArchSplit({ photo, alt, children }: { photo: PhotoKey; alt?: string; children: ReactNode }) {
  return (
    <div className="grille">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <div className="arche"><img src={photoUrl(photo, 800, 1000, true)} alt={alt ?? ''} loading="lazy" width={800} height={1000} /></div>
      <div>{children}</div>
    </div>
  )
}

export const altOf = (key: PhotoKey, lang: Locale) => photos[key].alt[lang]
