import type { ReactNode } from 'react'
import type { Mission, Need } from '../content/tour'
import type { Locale } from '../i18n/config'
import type { Dictionary } from '../i18n/dictionaries'
import { Countdown } from './Countdown'
import { Eyebrow } from './ui'

export const missionNumber = (n: number) => String(n).padStart(2, '0')

/**
 * A mission of the Impact tour: its facts and countdown on the left, its needs and their gauges
 * on the right. `children` closes the needs column (a call to action).
 */
export function MissionDetails({ mission, lang, labels, children }: { mission: Mission; lang: Locale; labels: Dictionary['impactProgram']['tour']; children?: ReactNode }) {
  const t = labels
  const needValue = (need: Need) => {
    if (need.goal === undefined) return t.goalSoon
    const goal = need.unit === 'days' ? t.days.replace('{n}', String(need.goal)) : need.goal
    return `${need.got ?? 0} / ${goal}`
  }

  return (
    <div className="mission">
      <div className="fiche-m">
        <Eyebrow>{t.current}</Eyebrow>
        <h3>{t.mission} <span className="serif">{missionNumber(mission.number)}</span></h3>
        <dl>
          <div><dt>{t.facts.dates}</dt><dd>{mission.dates?.[lang] ?? t.toConfirm}</dd></div>
          <div><dt>{t.facts.place}</dt><dd>{mission.city ?? t.toConfirm}</dd></div>
          <div><dt>{t.facts.children}</dt><dd>{mission.children ? t.children.replace('{n}', String(mission.children)) : t.toConfirm}</dd></div>
          <div><dt>{t.facts.host}</dt><dd>{mission.host ?? t.toConfirm}</dd></div>
        </dl>
        {mission.start && mission.end ? <Countdown start={mission.start} end={mission.end} labels={t.countdown} /> : null}
      </div>
      <div className="besoins">
        <h3>{t.needsTitle.replace('{n}', missionNumber(mission.number))}</h3>
        <p>{t.needsText}</p>
        <ul>
          {mission.needs?.map((need) => (
            <li key={need.key}>
              <div className="ligne-b">
                <span>{t.needs[need.key]}</span>
                <b className={need.goal === undefined ? 'a-venir' : undefined}>{needValue(need)}</b>
              </div>
              <div className="jauge" aria-hidden="true">
                <i style={{ width: `${need.goal ? Math.min(100, Math.round((100 * (need.got ?? 0)) / need.goal)) : 0}%` }} />
              </div>
            </li>
          ))}
        </ul>
        <p className="note-don"><b>{t.equipmentLabel}</b> {t.equipmentNote}</p>
        {children}
      </div>
    </div>
  )
}
