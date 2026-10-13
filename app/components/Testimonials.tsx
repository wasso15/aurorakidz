'use client'

import { useState } from 'react'
import type { TestimonialKind } from '../content/testimonials'
import { CheckIcon, PersonIcon, PlayIcon } from './icons'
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
  /** Poster crops: wide for the featured card, tall for the others, large for the viewer. */
  wide: string
  tall: string
  large: string
  file?: string
  youtube?: string
}
export type WrittenItem = { id: string; kind: TestimonialKind; name: string; role: string; text: string }
export type TestimonialLabels = {
  eyebrow: string; filterLabel: string; all: string; parent: string; child: string; school: string
  play: string; dataNote: string; videoOf: string
}

type Props = {
  /** 'full': the home-page section with filters. 'duo': one video and one quote, for a program page. */
  layout: 'full' | 'duo'
  title: string
  videos: VideoItem[]
  written: WrittenItem[]
  labels: TestimonialLabels
  viewer: LightboxLabels
  sample?: string | false
}

function VideoCard({ video, shape, playLabel, onPlay }: { video: VideoItem; shape: 'grande' | 'bobine' | 'duo'; playLabel: string; onPlay: () => void }) {
  return (
    <button className={`video${shape === 'duo' ? '' : ` ${shape}`}`} type="button" onClick={onPlay} aria-label={`${playLabel} ${video.name}, ${video.duration}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={shape === 'bobine' ? video.tall : video.wide} alt="" loading="lazy" />
      <span className="puce qui">{video.badge}</span>
      <span className="duree"><PlayIcon />{video.duration}</span>
      <span className="lecture"><PlayIcon /></span>
      <span className="legende">
        {shape !== 'bobine' && video.quote ? <span className="dit">«&nbsp;{video.quote}&nbsp;»</span> : null}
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

  const [featured, ...others] = videos
  const show = <T extends { kind: TestimonialKind }>(list: T[]) => (filter === 'all' ? list : list.filter((x) => x.kind === filter))
  const reels = layout === 'duo' ? [] : show(others)
  const playable = featured ? [featured, ...reels] : []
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

  const quotes = show(written).slice(0, 2)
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
              <button key={value} className="filtre" type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
            ))}
          </div>
        </div>
        {featured ? (
          <>
            <div className={`scene${quotes.length ? '' : ' seule'}`}>
              <VideoCard video={featured} shape="grande" playLabel={labels.play} onPlay={() => play(featured)} />
              {quotes.length ? <div className="mots">{quotes.map((w) => <Quote key={w.id} item={w} />)}</div> : null}
            </div>
            <div className="bobines">
              {reels.map((v) => <VideoCard key={v.id} video={v} shape="bobine" playLabel={labels.play} onPlay={() => play(v)} />)}
            </div>
            <p className="sobre"><CheckIcon />{labels.dataNote}</p>
          </>
        ) : (
          <div className="mots x3">
            {show(written).map((w) => <Quote key={w.id} item={w} />)}
          </div>
        )}
      </div>
      {lightbox}
    </section>
  )
}
