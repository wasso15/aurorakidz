'use client'

import { useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { PauseIcon, PlayIcon } from './icons'
import { Accent, ButtonLink } from './ui'

export type HeroCampaign = {
  program: string
  start: number
  end: number
  label: string
  badge: string
  title: string
  facts: string[]
  cta: { label: string; href: string }
  secondary: { label: string; href: string }
  image: { src: string; alt: string }
  /** "sample" tag, when the campaign is placeholder content. */
  sample: string | null
}
export type HeroRotatorLabels = {
  region: string; mission: string; pause: string; play: string
  closesIn: string; days: string; hours: string; minutes: string
}

type Remaining = { days: number; hours: number; minutes: number }

function remaining(end: number): Remaining {
  const minutes = Math.floor(Math.max(0, end - Date.now()) / 60000)
  return { days: Math.floor(minutes / 1440), hours: Math.floor((minutes % 1440) / 60), minutes: minutes % 60 }
}

const two = (n: number) => String(n).padStart(2, '0')

/**
 * Top of the home page. Outside a campaign it shows the usual hero (`children`) and nothing else.
 * During a campaign it alternates between the announcement, shown first, and the usual hero.
 */
export function HeroRotator({ campaign, labels, children }: { campaign: HeroCampaign | null; labels: HeroRotatorLabels; children: ReactNode }) {
  const [active, setActive] = useState(false)
  // 0 = the announcement, 1 = the usual hero
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [left, setLeft] = useState<Remaining | null>(null)
  const start = campaign?.start
  const end = campaign?.end

  // the pages are built ahead of time: whether the campaign is on is only known in the browser
  useLayoutEffect(() => {
    if (start === undefined || end === undefined) return
    const now = Date.now()
    setActive(now >= start && now <= end)
  }, [start, end])

  // same flag as the one set before the first paint by the layout's inline script
  useLayoutEffect(() => {
    const root = document.documentElement
    if (active) root.setAttribute('data-campagne', 'on')
    else root.removeAttribute('data-campagne')
  }, [active])

  useEffect(() => {
    if (!active || end === undefined) return
    const tick = () => {
      setLeft(remaining(end))
      if (Date.now() > end) setActive(false)
    }
    tick()
    const timer = setInterval(tick, 30000)
    return () => clearInterval(timer)
  }, [active, end])

  if (!campaign) return <>{children}</>

  const onCampaign = active && index === 0
  const tracks = [campaign.label, labels.mission]

  return (
    <div className="hero-scene" data-vue={active ? (onCampaign ? 'campagne' : 'normal') : undefined}>
      <div className="hero-vue vue-normal" inert={onCampaign}>{children}</div>

      <div className="hero-vue vue-campagne" role="region" aria-label={campaign.label} inert={!onCampaign}>
        <div className={`hero-prog campagne c-${campaign.program}`}>
          <div className="wrap">
            <div className="grille">
              <div className="texte">
                <p className="badge"><i />{campaign.badge}</p>
                <h2><Accent text={campaign.title} /></h2>
                <div className="faits">
                  {campaign.facts.map((fact) => <span key={fact} className="puce">{fact}</span>)}
                  {campaign.sample && <span className="exemple">{campaign.sample}</span>}
                </div>
                <div className="cta">
                  <ButtonLink href={campaign.cta.href} variant="soleil">{campaign.cta.label}</ButtonLink>
                  <ButtonLink href={campaign.secondary.href} variant="ligne">{campaign.secondary.label}</ButtonLink>
                </div>
                <p className="decompte">
                  {left && (
                    <>
                      <span>{labels.closesIn}</span>
                      <span className="case"><b>{left.days}</b>{labels.days}</span>
                      <span className="case"><b>{two(left.hours)}</b>{labels.hours}</span>
                      <span className="case"><b>{two(left.minutes)}</b>{labels.minutes}</span>
                    </>
                  )}
                </p>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <div className="photo"><img src={campaign.image.src} alt={campaign.image.alt} width={900} height={1040} /></div>
            </div>
          </div>
        </div>
      </div>

      {active && (
        <div className="hero-pistes">
          <div className={`wrap${paused ? ' pause' : ''}`} role="group" aria-label={labels.region}>
            {tracks.map((label, i) => (
              <button key={label} className={`piste${index === i ? ' actif' : ''}`} type="button" aria-pressed={index === i} onClick={() => setIndex(i)}>
                <span>{label}</span>
                {/* the bar fills in a few seconds (see .piste in globals.css), then hands over to the other view */}
                <i onAnimationEnd={() => setIndex((i + 1) % tracks.length)} />
              </button>
            ))}
            <button className="arret" type="button" aria-label={paused ? labels.play : labels.pause} aria-pressed={paused} onClick={() => setPaused(!paused)}>
              {paused ? <PlayIcon /> : <PauseIcon />}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
