'use client'

import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { youtubeEmbed, youtubeWatch } from '../lib/youtube'

/** Opens a YouTube video in a dialog (the player is loaded only then), with a link to it on YouTube in case it does not play here. */
/** `upright`: a YouTube Short (9:16), played in a tall window. */
export function VideoButton({ youtube, title, closeLabel, youtubeLabel, upright = false, className, children }: { youtube: string; title: string; closeLabel: string; youtubeLabel: string; upright?: boolean; className: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" className={className} aria-label={title} onClick={(e) => {
        // the dialog grows out of the button that opened it
        const b = e.currentTarget.getBoundingClientRect()
        dialog.current?.style.setProperty('--dx', `${b.x + b.width / 2 - innerWidth / 2}px`)
        dialog.current?.style.setProperty('--dy', `${b.y + b.height / 2 - innerHeight / 2}px`)
        setOpen(true)
        dialog.current?.showModal()
      }}>{children}</button>
      <dialog ref={dialog} className={upright ? 'm-video debout' : 'm-video'} aria-label={title} onClose={() => setOpen(false)}>
        <div className="m-video-barre">
          <button type="button" onClick={() => dialog.current?.close()}>{closeLabel}</button>
          <a href={youtubeWatch(youtube, upright)} target="_blank" rel="noopener noreferrer">{youtubeLabel}</a>
        </div>
        {open ? <iframe src={youtubeEmbed(youtube)} referrerPolicy="strict-origin-when-cross-origin" title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /> : null}
      </dialog>
    </>
  )
}

// one drawing per workshop, on a 520x300 board
const drawings: ReactNode[] = [
  <g key="0"><rect x="60" y="20" width="400" height="236" rx="18" fill="#fbf6ee" fillOpacity=".08" stroke="#fbf6ee" strokeOpacity=".35" strokeWidth="2" /><rect x="84" y="44" width="352" height="188" rx="8" fill="#14112b" fillOpacity=".6" /><rect x="108" y="70" width="140" height="14" rx="7" fill="#ffb81c" /><rect x="108" y="98" width="220" height="10" rx="5" fill="#fbf6ee" fillOpacity=".4" /><rect x="108" y="118" width="180" height="10" rx="5" fill="#fbf6ee" fillOpacity=".25" /><rect x="108" y="150" width="96" height="56" rx="10" fill="#c8102e" /><rect x="216" y="150" width="96" height="56" rx="10" fill="#fbf6ee" fillOpacity=".18" /><rect x="324" y="150" width="88" height="56" rx="10" fill="#fbf6ee" fillOpacity=".18" /><path d="M30 276h460" stroke="#fbf6ee" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" /></g>,
  <g key="1"><rect x="90" y="40" width="230" height="56" rx="14" fill="#ffb81c" /><rect x="90" y="104" width="300" height="56" rx="14" fill="#c8102e" /><rect x="122" y="168" width="250" height="56" rx="14" fill="#fbf6ee" fillOpacity=".3" /><rect x="90" y="232" width="190" height="40" rx="14" fill="#c8102e" /></g>,
  <g key="2" fill="#fbf6ee" fillOpacity=".14">{[0, 1, 2, 3, 4].flatMap((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={70 + c * 98} y={24 + r * 50} width="90" height="42" rx="8" {...(r === 0 ? { fill: '#ffb81c', fillOpacity: 1 } : c === 3 && r === 4 ? { fill: '#c8102e', fillOpacity: 1 } : {})} />))}</g>,
  <g key="3"><path d="M110 120h300l-22 140a20 20 0 0 1-20 16H152a20 20 0 0 1-20-16z" fill="#ffb81c" /><path d="M180 120V96a80 64 0 0 1 160 0v24" fill="none" stroke="#fbf6ee" strokeOpacity=".5" strokeWidth="12" /></g>,
  <g key="4"><path d="M260 30l34 70 78 11-56 55 13 77-69-36-69 36 13-77-56-55 78-11z" fill="#ffb81c" /><circle cx="100" cy="80" r="10" fill="#c8102e" /><circle cx="420" cy="70" r="14" fill="#fbf6ee" fillOpacity=".4" /><circle cx="430" cy="220" r="10" fill="#c8102e" /><circle cx="90" cy="220" r="14" fill="#fbf6ee" fillOpacity=".4" /></g>,
]

/** The programme of the six days: a list of tabs and the panel of the one chosen. */
export function MissionDays({ label, tag, items }: { label: string; tag: string; items: { title: string; short: string; text: string }[] }) {
  const [at, setAt] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  function move(e: KeyboardEvent) {
    const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: items.length - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    const next = (to + items.length) % items.length
    setAt(next)
    tabs.current[next]?.focus()
  }
  return (
    <div className="m-jours">
      <div role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={move}>
        {items.map((item, i) => (
          <button key={item.title} ref={(el) => { tabs.current[i] = el }} type="button" role="tab" id={`jour-${i}`} aria-selected={i === at} aria-controls="jour-panneau" tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)}>
            <b>{String(i + 1).padStart(2, '0')}</b><span><strong>{item.title}</strong>{item.short}</span>
          </button>
        ))}
      </div>
      <div className="m-panneau" role="tabpanel" id="jour-panneau" aria-labelledby={`jour-${at}`}>
        <svg key={at} viewBox="0 0 520 300" aria-hidden="true">{drawings[at]}</svg>
        <div><p key={at}><b>{items[at].title}</b>{items[at].text}</p><span>{tag}</span></div>
      </div>
    </div>
  )
}
