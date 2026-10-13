import type { Localized } from '../i18n/config'

/**
 * BOOTCAMP SESSIONS — SAMPLE ENTRIES. Replace them with the real sessions, then set
 * `sessionsAreSamples` to false. Leave the list empty when no session is scheduled:
 * the page then invites parents to ask to be notified.
 */
export const sessionsAreSamples = true

export type Session = {
  id: string
  label: Localized
  dates: Localized
  title: Localized
  tags: Localized[]
  /** Price as displayed, e.g. '60 $'. */
  price: string
  seats: number
  seatsLeft: number
}

export const sessions: Session[] = [
  {
    id: 'scratch', price: '60 $', seats: 12, seatsLeft: 3,
    label: { fr: 'Noël · semaine 1', en: 'Christmas · week 1' },
    dates: { fr: '21 → 26 déc.', en: '21 → 26 Dec' },
    title: { fr: 'Mes premiers jeux avec Scratch', en: 'My first games with Scratch' },
    tags: [{ fr: '8 à 10 ans', en: 'Ages 8–10' }, { fr: 'Programmation', en: 'Coding' }, { fr: 'Gombe', en: 'Gombe' }],
  },
  {
    id: 'robots', price: '75 $', seats: 12, seatsLeft: 7,
    label: { fr: 'Noël · semaine 2', en: 'Christmas · week 2' },
    dates: { fr: '28 déc. → 2 janv.', en: '28 Dec → 2 Jan' },
    title: { fr: 'Robots et capteurs', en: 'Robots and sensors' },
    tags: [{ fr: '10 à 12 ans', en: 'Ages 10–12' }, { fr: 'Robotique', en: 'Robotics' }, { fr: 'Gombe', en: 'Gombe' }],
  },
  {
    id: 'ia', price: '75 $', seats: 12, seatsLeft: 0,
    label: { fr: 'Noël · semaine 2', en: 'Christmas · week 2' },
    dates: { fr: '28 déc. → 2 janv.', en: '28 Dec → 2 Jan' },
    title: { fr: "Créer avec l'intelligence artificielle", en: 'Creating with artificial intelligence' },
    tags: [{ fr: '12 à 14 ans', en: 'Ages 12–14' }, { fr: 'IA', en: 'AI' }, { fr: 'Ngaliema', en: 'Ngaliema' }],
  },
]
