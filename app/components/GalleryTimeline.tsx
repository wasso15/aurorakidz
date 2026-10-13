'use client'

import { useState } from 'react'
import type { AlbumCategory } from '../content/gallery'
import { PlayIcon } from './icons'
import { Lightbox, type LightboxItem, type LightboxLabels } from './Lightbox'

export type GalleryView = {
  shape: 'l' | 'w' | 'h' | 'd'
  thumb: string
  large: string
  alt: string
  video?: { duration: string; file?: string; youtube?: string }
  /** Number of photos of the album that are not displayed, shown over the last view. */
  more?: number
}
export type GalleryAlbum = {
  id: string
  year: number
  month: string
  category: AlbumCategory
  categoryLabel: string
  title: string
  place: string
  text: string
  counts: string[]
  views: GalleryView[]
}
export type GalleryLabels = {
  filterLabel: string; goTo: string; goToLabel: string; zoom: string; playVideo: string; more: string; photos: string; end: string
  filters: { value: 'all' | AlbumCategory; label: string }[]
}

/** Albums along a timeline, most recent first, with a program filter and a full-screen viewer. */
export function GalleryTimeline({ albums, labels, viewer }: { albums: GalleryAlbum[]; labels: GalleryLabels; viewer: LightboxLabels }) {
  const [filter, setFilter] = useState<'all' | AlbumCategory>('all')
  const [open, setOpen] = useState<number | null>(null)

  const visible = filter === 'all' ? albums : albums.filter((a) => a.category === filter)
  const years = [...new Set(visible.map((a) => a.year))]
  const items: LightboxItem[] = visible.flatMap((a) =>
    a.views.map((v) => ({
      src: v.large,
      alt: v.alt,
      title: a.title,
      caption: `${a.month} ${a.year} · ${a.place}`,
      video: v.video ? { file: v.video.file, youtube: v.video.youtube } : undefined,
    })),
  )
  // position of each album's first view in the viewer's list
  const offsets = new Map<string, number>()
  visible.reduce((n, a) => (offsets.set(a.id, n), n + a.views.length), 0)

  return (
    <>
      <div className="outils wrap">
        <div className="rangee">
          <div className="filtres" role="group" aria-label={labels.filterLabel}>
            {labels.filters.map((f) => (
              <button key={f.value} className="filtre" type="button" aria-pressed={filter === f.value} onClick={() => setFilter(f.value)}>{f.label}</button>
            ))}
          </div>
          <nav className="annees" aria-label={labels.goToLabel}>
            <span>{labels.goTo}</span>
            {years.map((y) => <a key={y} href={`#y${y}`}>{y}</a>)}
          </nav>
        </div>
      </div>

      <div className="frise wrap">
        {years.map((year) => (
          <div key={year} className="millesime">
            <h2 className="an" id={`y${year}`}>{year}</h2>
            {visible.filter((a) => a.year === year).map((a) => (
              <article key={a.id} className="album">
                <div className="repere"><b>{a.month}</b><span>{a.year} · {a.place}</span></div>
                <div>
                  <div className="titre">
                    <div>
                      <span className={`etiq c-${a.category === 'event' ? 'evenement' : a.category}`}>{a.categoryLabel}</span>
                      <h3>{a.title}</h3>
                      <p>{a.text}</p>
                    </div>
                    <div className="meta">{a.counts.map((c) => <span key={c} className="puce">{c}</span>)}</div>
                  </div>
                  <div className="mosa">
                    {a.views.map((v, i) => (
                      <button
                        key={v.thumb}
                        className={`vue ${v.shape}`}
                        type="button"
                        onClick={() => setOpen((offsets.get(a.id) ?? 0) + i)}
                        aria-label={v.more ? `${labels.more.replace('{n}', String(v.more))} ${a.title}` : `${v.video ? labels.playVideo : labels.zoom} : ${v.alt}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={v.thumb} alt={v.more ? '' : v.alt} loading="lazy" />
                        {v.video ? <><span className="lecture"><PlayIcon /></span><span className="duree">{v.video.duration}</span></> : null}
                        {v.more ? <span className="reste"><span>+{v.more}<small>{labels.photos}</small></span></span> : null}
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ))}
        <div className="fin-frise"><p>{labels.end}</p></div>
      </div>

      <Lightbox items={items} index={open} onIndex={setOpen} labels={viewer} />
    </>
  )
}
