'use client'

import { useState } from 'react'
import type { TestimonialKind } from '../content/testimonials'
import { ArrowIcon, CheckIcon, PauseIcon, PersonIcon, PlayIcon } from './icons'
import { Lightbox, type LightboxItem, type LightboxLabels } from './Lightbox'
import { Accent, Eyebrow, SectionHeader } from './ui'

export type VideoItem = {
  id: string
  kind: TestimonialKind
  /** e.g. "Parent · Bootcamp" */
  badge: string
  name: string
  role: string
  quote?: string
  duration: string
  /** Poster crops: wide for the card, large for the viewer. */
  wide: string
  large: string
  file?: string
  youtube?: string
}
export type WrittenItem = { id: string; kind: TestimonialKind; name: string; role: string; text: string }
export type TestimonialLabels = {
  eyebrow: string; filterLabel: string; all: string; parent: string; child: string; school: string
  play: string; dataNote: string; videoOf: string
  carousel: string; position: string; pause: string; resume: string; previous: string; next: string
}

type Props = {
  /** 'full': the section with filters, whose testimonials take turns. 'duo': one video and one quote, for a program page. */
  layout: 'full' | 'duo'
  title: string
  videos: VideoItem[]
  written: WrittenItem[]
  labels: TestimonialLabels
  viewer: LightboxLabels
  sample?: string | false
}

const two = (n: number) => String(n).padStart(2, '0')

function VideoCard({ video, shape, playLabel, onPlay }: { video: VideoItem; shape: 'grande' | 'duo'; playLabel: string; onPlay: () => void }) {
  return (
    <button className={`video${shape === 'duo' ? '' : ` ${shape}`}`} type="button" onClick={onPlay} aria-label={`${playLabel} ${video.name}, ${video.duration}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={video.wide} alt="" loading="lazy" />
      <span className="puce qui">{video.badge}</span>
      <span className="duree"><PlayIcon />{video.duration}</span>
      <span className="lecture"><PlayIcon /></span>
      <span className="legende">
        {video.quote ? <span className="dit">«&nbsp;{video.quote}&nbsp;»</span> : null}
        <b>{video.name}</b>
        <small>{video.role}</small>
      </span>
    </button>
  )
}

function Quote({ item, light = false }: { item: WrittenItem; light?: boolean }) {
  return (
    <figure className={`mot${light ? ' clair' : ''}`}>
      <blockquote>{item.text}</blockquote>
      <figcaption className="auteur">
        <span className="portrait"><PersonIcon /></span>
        <div><b>{item.name}</b><span>{item.role}</span></div>
      </figcaption>
    </figure>
  )
}

export function Testimonials({ layout, title, videos, written, labels, viewer, sample }: Props) {
  const [filter, setFilter] = useState<'all' | TestimonialKind>('all')
  const [open, setOpen] = useState<number | null>(null)
  // the testimonial on show; the bar under it fills in eight seconds (see .pas-t in globals.css), then hands over
  const [step, setStep] = useState(0)
  const [paused, setPaused] = useState(false)

  const featured = videos[0]
  const show = <T extends { kind: TestimonialKind }>(list: T[]) => (filter === 'all' ? list : list.filter((x) => x.kind === filter))
  const playable = layout === 'duo' ? (featured ? [featured] : []) : show(videos)
  const items: LightboxItem[] = playable.map((v) => ({
    src: v.large,
    alt: v.name,
    title: v.name,
    caption: `${v.role} · ${labels.videoOf} ${v.duration}`,
    video: { file: v.file, youtube: v.youtube },
  }))
  const play = (video: VideoItem) => setOpen(playable.indexOf(video))
  const lightbox = <Lightbox items={items} index={open} onIndex={setOpen} labels={viewer} />

  if (layout === 'duo') {
    if (!featured && written.length === 0) return null
    return (
      <section className="wrap" style={{ paddingTop: 0 }}>
        <SectionHeader eyebrow={labels.eyebrow} title={title} sample={featured ? sample : false} />
        <div className={featured && written[0] ? 'duo-temoin' : undefined}>
          {featured ? <VideoCard video={featured} shape="duo" playLabel={labels.play} onPlay={() => play(featured)} /> : null}
          {written[0] ? <Quote item={written[0]} light /> : null}
        </div>
        {lightbox}
      </section>
    )
  }

  // each turn shows one video and the next two written testimonials, both taken in turn
  const count = playable.length
  const at = count ? step % count : 0
  const video = playable[at]
  const allQuotes = show(written)
  const quotes = allQuotes.length <= 2 ? allQuotes : [0, 1].map((k) => allQuotes[(step + k) % allQuotes.length])
  const go = (n: number) => setStep((n + count) % count)
  const filters = [['all', labels.all], ['parent', labels.parent], ['child', labels.child], ['school', labels.school]] as const

  return (
    <section className="temoins" id="testimonials">
      <div className="wrap">
        <div className="entete">
          <div>
            <Eyebrow sample={featured ? sample : false}>{labels.eyebrow}</Eyebrow>
            <h2><Accent text={title} /></h2>
          </div>
          <div className="filtres" role="group" aria-label={labels.filterLabel}>
            {filters.map(([value, label]) => (
              <button key={value} className="filtre" type="button" aria-pressed={filter === value} onClick={() => { setFilter(value); setStep(0) }}>{label}</button>
            ))}
          </div>
        </div>
        {video ? (
          <>
            {/* while it moves on its own, screen readers are not interrupted; once paused, a change is read out */}
            <div className={`scene${quotes.length ? '' : ' seule'}`} aria-live={paused ? 'polite' : 'off'}>
              <VideoCard key={video.id} video={video} shape="grande" playLabel={labels.play} onPlay={() => play(video)} />
              {quotes.length ? <div className="mots">{quotes.map((w) => <Quote key={`${step}-${w.id}`} item={w} />)}</div> : null}
            </div>
            {count > 1 ? (
              <div className={`defile${paused || open !== null ? ' pause' : ''}`} role="group" aria-label={labels.carousel}>
                <span className="compteur" aria-hidden="true">{two(at + 1)}<small> / {two(count)}</small></span>
                <div className="pas">
                  {playable.map((v, i) => (
                    <button
                      key={v.id}
                      type="button"
                      className={`pas-t${i === at ? ' actif' : i < at ? ' vu' : ''}`}
                      aria-label={labels.position.replace('{n}', String(i + 1)).replace('{total}', String(count))}
                      aria-current={i === at ? 'true' : undefined}
                      onClick={() => setStep(i)}
                    >
                      <i onAnimationEnd={i === at ? () => go(at + 1) : undefined} />
                    </button>
                  ))}
                </div>
                <div className="fleches">
                  <button type="button" className="prec" aria-label={labels.previous} onClick={() => go(at - 1)}><ArrowIcon /></button>
                  <button type="button" aria-label={paused ? labels.resume : labels.pause} aria-pressed={paused} onClick={() => setPaused(!paused)}>
                    {paused ? <PlayIcon /> : <PauseIcon />}
                  </button>
                  <button type="button" aria-label={labels.next} onClick={() => go(at + 1)}><ArrowIcon /></button>
                </div>
              </div>
            ) : null}
            <p className="sobre"><CheckIcon />{labels.dataNote}</p>
          </>
        ) : (
          <div className="mots x3">
            {allQuotes.map((w) => <Quote key={w.id} item={w} />)}
          </div>
        )}
      </div>
      {lightbox}
    </section>
  )
}
