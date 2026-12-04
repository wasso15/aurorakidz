'use client'

import { useEffect, useState } from 'react'

export type CountdownLabels = { before: string; during: string; after: string; days: string; hours: string }

/**
 * Time left before a mission starts, then "under way" and "completed". The pages are built ahead of
 * time, so the clock is only read in the browser; until then the boxes show a dash.
 */
export function Countdown({ start, end, labels }: { start: string; end: string; labels: CountdownLabels }) {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const timer = setInterval(tick, 60000)
    return () => clearInterval(timer)
  }, [])

  const from = Date.parse(start)
  const to = Date.parse(end)

  if (now !== null && now >= from) {
    const during = now <= to
    return (
      <div className={`decompte-m ${during ? 'en-cours' : 'fini'}`} role="status">
        {during && <i aria-hidden="true" />}
        <span>{during ? labels.during : labels.after}</span>
      </div>
    )
  }

  const hours = now === null ? null : Math.floor((from - now) / 3600000)
  return (
    <div className="decompte-m" role="timer">
      <span>{labels.before}</span>
      <div className="cases">
        <span className="case-m"><b>{hours === null ? '–' : Math.floor(hours / 24)}</b>{labels.days}</span>
        <span className="case-m"><b>{hours === null ? '–' : String(hours % 24).padStart(2, '0')}</b>{labels.hours}</span>
      </div>
    </div>
  )
}
