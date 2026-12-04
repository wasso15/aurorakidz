import type { Localized } from '../i18n/config'

/**
 * AURORA KIDZ IMPACT TOUR — SAMPLE FIGURES. The mission dates come from the validated mockup; the
 * needs (what is collected / the goal) are examples. Replace them with the real figures, then set
 * `tourIsSample` to false. The texts of the page are in app/i18n/fr.ts and en.ts (impactProgram).
 */
export const tourIsSample = true

/** The short film shown at the top of the page. */
export const film = {
  /** Id of the YouTube video once it is online, e.g. 'dQw4w9WgXcQ'. Empty: the player shows the release date. */
  youtube: '6au8ksi1FTw',
  /** Release date (YYYY-MM-DD), shown while the film is not online. */
  availableOn: '2026-10-31',
  /** A still of the film, e.g. '/photos/film-chaise-cahier.jpg'. Empty: an illustration of the chair and the notebook. */
  poster: '',
}

export type MissionStatus = 'preparing' | 'upcoming' | 'ongoing' | 'done'

export type NeedKey = 'laptops' | 'projector' | 'generator' | 'internet' | 'trainers' | 'food'

/** What a mission needs: `got` out of `goal`. Without `goal`, the goal is "to be set". */
export type Need = { key: NeedKey; got?: number; goal?: number; unit?: 'days' }

export type Mission = {
  number: number
  status: MissionStatus
  /** First and last moment of the mission, Kinshasa time (+01:00): the countdown runs to `start`. */
  start?: string
  end?: string
  /** Shown on the mission's tab, e.g. "December 2026". */
  month?: Localized
  dates?: Localized
  city?: string
  /** Number of children taking part, once known. */
  children?: number
  /** Name of the host structure, once it can be published. */
  host?: string
  needs?: Need[]
}

export const missions: Mission[] = [
  {
    number: 1,
    status: 'preparing',
    start: '2026-12-26T00:00:00+01:00',
    end: '2026-12-31T23:59:59+01:00',
    month: { fr: 'Décembre 2026', en: 'December 2026' },
    dates: { fr: '26 – 31 décembre 2026', en: '26 – 31 December 2026' },
    city: 'Kinshasa',
    needs: [
      { key: 'laptops', got: 6, goal: 15 },
      { key: 'projector', got: 0, goal: 1 },
      { key: 'generator', got: 0, goal: 1 },
      { key: 'internet', got: 0, goal: 6, unit: 'days' },
      { key: 'trainers', got: 3, goal: 5 },
      { key: 'food' },
    ],
  },
  { number: 2, status: 'upcoming' },
]

/**
 * Donation page of the current mission (/donate). Mobile money is paid in Congolese francs
 * (Airtel, Orange, Vodacom in the DRC), the card in US dollars (from any country).
 * `amounts` are the suggested buttons; `min` and `max` bound the free amount. `networks` are the
 * SasPay codes of the mobile money networks of the DRC (the ones SasPay has switched off are hidden).
 * `max` follows SasPay's lowest ceiling among them (Orange: 10,000,000 CDF per payment).
 */
export const missionDonation = {
  mobile: {
    currency: 'CDF', country: 'CD', amounts: [5000, 10000, 25000, 50000], min: 1000, max: 10_000_000,
    networks: [
      { code: 'airtel_cd', name: 'Airtel Money' },
      { code: 'orange_cd', name: 'Orange Money' },
      { code: 'vodacom_cd', name: 'M-Pesa' },
      { code: 'afrimoney_cd', name: 'Afrimoney' },
    ],
  },
  card: { currency: 'USD', amounts: [10, 25, 50, 100], min: 1, max: 10_000 },
} as const
export type PaymentMethod = 'mobile' | 'card'

/**
 * Description of a mobile money donation at SasPay. SasPay does not give a transaction's metadata
 * back, so this text is what ties the payment to its mission in the amount collected: keep it as is.
 */
export const missionPaymentLabel = (n: number) => `Aurora Kidz Impact - Mission ${String(n).padStart(2, '0')}`
export const missionPaymentPattern = (n: number) => new RegExp(`Aurora Kidz Impact\\s*\\S?\\s*Mission ${String(n).padStart(2, '0')}(?!\\d)`)

/** The mission under way or being prepared: the first one that is not over (else the last one). */
export const currentMission = (): Mission => missions.find((m) => m.status !== 'done') ?? missions[missions.length - 1]

/** Results of each mission, published after it ends. Empty values show a dash. */
export const report: { children?: number; projects?: number; donations?: string } = {}

/** Partners of the tour, with their logo in /public/partners. */
export const tourPartners: { name: string; logo: string; url?: string }[] = []
