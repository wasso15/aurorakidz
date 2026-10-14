import type { Localized } from '../i18n/config'
import type { PhotoKey } from './photos'

/**
 * HOME PAGE CAMPAIGN — SAMPLE ENTRY. Between `start` and `end`, the top of the home page alternates
 * between this announcement and the usual hero; outside these dates only the usual hero shows.
 * Replace the texts and dates, then set `campaignIsSample` to false.
 * Set `campaign` to null when there is nothing to announce.
 */
export const campaignIsSample = true

export type Campaign = {
  /** Programme whose colours the announcement takes. */
  program: 'bootcamp' | 'impact' | 'schoollab'
  /** First and last moment of the campaign, Kinshasa time (+01:00). The countdown runs to `end`. */
  start: string
  end: string
  /** Short name shown on the hero's switch, next to "Aurora Kidz". */
  label: Localized
  badge: Localized
  /** Words between *asterisks* are set in the accent style. */
  title: Localized
  facts: Localized[]
  /** Paths are site pages, without the language: '/programs/bootcamp#sessions'. */
  cta: { label: Localized; path: string }
  secondary: { label: Localized; path: string }
  photo: PhotoKey
}

/** Off for now: only the usual hero shows. Set it to `christmasBootcamp` to turn the announcement back on. */
export const campaign: Campaign | null = null

export const christmasBootcamp: Campaign = {
  program: 'bootcamp',
  start: '2026-10-01T00:00:00+01:00',
  end: '2026-12-14T23:59:59+01:00',
  label: { fr: 'Bootcamp de Noël', en: 'Christmas Bootcamp' },
  badge: { fr: "Inscriptions ouvertes · jusqu'au 14 déc.", en: 'Enrolment open · until 14 Dec' },
  title: { fr: 'Bootcamp de Noël : *les inscriptions sont ouvertes.*', en: 'Christmas Bootcamp: *enrolment is open.*' },
  facts: [
    { fr: '21 → 26 déc.', en: '21 → 26 Dec' },
    { fr: '8 à 14 ans', en: 'Ages 8–14' },
    { fr: 'Gombe', en: 'Gombe' },
    { fr: '3 places restantes', en: '3 places left' },
  ],
  cta: { label: { fr: 'Inscrire mon enfant', en: 'Enrol my child' }, path: '/programs/bootcamp#sessions' },
  secondary: { label: { fr: 'Voir le programme', en: 'See the program' }, path: '/programs/bootcamp' },
  photo: 'headphones',
}
