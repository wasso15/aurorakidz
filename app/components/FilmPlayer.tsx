'use client'

import { useState, type ReactNode } from 'react'
import { youtubeEmbed } from '../lib/youtube'
import { PlayIcon } from './icons'

type Props = {
  /** YouTube id; empty while the film is not online. */
  youtube: string
  name: string
  credit: string
  playLabel: string
  /** "Available on 31 October", shown while there is nothing to play. */
  availability: string
  /** The still or its illustration. */
  children: ReactNode
}

/** The film's screen: its still until the visitor presses play, then the YouTube player (loaded only then). */
export function FilmPlayer({ youtube, name, credit, playLabel, availability, children }: Props) {
  const [playing, setPlaying] = useState(false)

  if (playing && youtube) {
    return (
      <div className="ecran lecture-en-cours">
        <iframe
          src={youtubeEmbed(youtube)}
          referrerPolicy="strict-origin-when-cross-origin"
          title={name}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  const poster = (
    <>
      <div className="affiche-film">{children}</div>
      <div className="generique"><small>{credit}</small><b>{name}</b></div>
      <span className="lecture"><PlayIcon /></span>
    </>
  )

  return youtube ? (
    <button type="button" className="ecran" onClick={() => setPlaying(true)} aria-label={`${playLabel} : ${name}`}>{poster}</button>
  ) : (
    <div className="ecran bientot">
      {poster}
      <span className="dispo">{availability}</span>
    </div>
  )
}
