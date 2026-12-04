import { useId } from 'react'

/**
 * Stand-in for the film's still, "the chair and the notebook": an empty school chair under a rising
 * sun, an open notebook on its seat, questions floating around it. No child is shown.
 * Replaced by the real still once `film.poster` is set in app/content/tour.ts.
 */
export function FilmArt({ title }: { title: string }) {
  // the art appears twice on the page (hero and film): each copy needs its own gradient id
  const sun = `soleil${useId().replace(/[^\w-]/g, '')}`
  return (
    <svg className="dessin" viewBox="0 0 400 400" role="img" aria-label={title} preserveAspectRatio="xMidYMax meet">
      <defs>
        <radialGradient id={sun} cx="50%" cy="38%" r="62%">
          <stop offset="0" stopColor="#ffb81c" />
          <stop offset=".42" stopColor="#ff6b4a" />
          <stop offset=".78" stopColor="#c8102e" />
          <stop offset="1" stopColor="#9a0c24" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="196" r="128" fill={`url(#${sun})`} />
      <circle cx="200" cy="196" r="156" fill="none" stroke="#ffb81c" strokeOpacity=".22" strokeWidth="1.5" strokeDasharray="2 9" />
      {/* the floor */}
      <path d="M44 342h312" stroke="#fbf6ee" strokeOpacity=".28" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="196" cy="343" rx="92" ry="7" fill="#14112b" fillOpacity=".45" />
      {/* the chair */}
      <g stroke="#fbf6ee" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M140 270l-8 72M246 270l8 72M138 306h112" strokeWidth="5" />
        <path d="M246 262l12-110" />
        <path d="M238 150l52 8-6 50-52-8z" fill="#fbf6ee" />
      </g>
      <rect x="124" y="256" width="134" height="14" rx="7" fill="#fbf6ee" />
      {/* the notebook, open on the seat */}
      <g transform="rotate(-6 186 244)">
        <path d="M142 250q22-10 44-2v-28q-22-8-44 2z" fill="#fff8ec" />
        <path d="M186 248q22-8 44 2v-28q-22-10-44-2z" fill="#f3eadc" />
        <path d="M150 232q15-6 30-1M150 240q15-6 30-1M192 231q15-5 30 1M192 239q15-5 30 1" stroke="#17152b" strokeOpacity=".22" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M186 220v28" stroke="#c8102e" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      {/* the questions */}
      <g fill="#ffb81c" style={{ fontFamily: 'var(--serif)', fontStyle: 'italic' }}>
        <text x="300" y="104" fontSize="58">?</text>
        <text x="82" y="138" fontSize="38" fillOpacity=".8">?</text>
        <text x="322" y="226" fontSize="28" fillOpacity=".6">?</text>
      </g>
      <g fill="#fbf6ee">
        <circle cx="112" cy="70" r="2.5" fillOpacity=".7" />
        <circle cx="70" cy="214" r="2" fillOpacity=".5" />
        <circle cx="262" cy="52" r="2" fillOpacity=".6" />
        <circle cx="348" cy="150" r="2.5" fillOpacity=".5" />
      </g>
    </svg>
  )
}
