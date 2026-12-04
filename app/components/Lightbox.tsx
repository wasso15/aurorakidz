'use client'

import { useEffect, useRef } from 'react'
import { youtubeEmbed } from '../lib/youtube'
import { ArrowIcon, CloseIcon } from './icons'

export type LightboxItem = {
  /** Large image, or poster of the video. */
  src: string
  alt: string
  title: string
  caption: string
  /** Present for a video. Without file or YouTube id, a "coming soon" notice is shown. */
  video?: { file?: string; youtube?: string }
}
export type LightboxLabels = { viewer: string; close: string; previous: string; next: string; pendingTitle: string; pendingText: string }

type Props = {
  items: LightboxItem[]
  /** Index of the item on screen, or null when closed. */
  index: number | null
  onIndex: (index: number | null) => void
  labels: LightboxLabels
}

/** Full-screen viewer for photos and videos. A video is only loaded once opened. */
export function Lightbox({ items, index, onIndex, labels }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const item = index === null ? null : items[index]

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (item && !dialog.open) dialog.showModal()
    if (!item && dialog.open) dialog.close()
  }, [item])

  const step = (by: number) => { if (index !== null) onIndex((index + by + items.length) % items.length) }
  const pending = item?.video && !item.video.file && !item.video.youtube

  return (
    <dialog
      ref={ref}
      className={`visionneuse${pending ? ' est-video' : ''}`}
      aria-label={labels.viewer}
      onClose={() => onIndex(null)}
      onClick={(e) => { if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains('cadre')) onIndex(null) }}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) }}
    >
      {item ? (
        <>
          <div className="cadre">
            {item.video?.file ? (
              <video key={item.src} src={item.video.file} poster={item.src} controls autoPlay playsInline />
            ) : item.video?.youtube ? (
              <iframe
                key={item.src}
                src={youtubeEmbed(item.video.youtube)}
                referrerPolicy="strict-origin-when-cross-origin"
                title={item.title}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={item.src} src={item.src} alt={item.alt} />
            )}
            {pending ? <div className="faux"><b>{labels.pendingTitle}</b>{labels.pendingText}</div> : null}
          </div>
          <div className="infos">
            <div><b>{item.title}</b><span>{item.caption}</span></div>
            {items.length > 1 ? <span className="compteur">{(index ?? 0) + 1} / {items.length}</span> : null}
          </div>
          <button className="v-fermer" type="button" aria-label={labels.close} onClick={() => onIndex(null)}><CloseIcon /></button>
          {items.length > 1 ? (
            <>
              <button className="v-prec" type="button" aria-label={labels.previous} onClick={() => step(-1)}><ArrowIcon /></button>
              <button className="v-suiv" type="button" aria-label={labels.next} onClick={() => step(1)}><ArrowIcon /></button>
            </>
          ) : null}
        </>
      ) : null}
    </dialog>
  )
}
